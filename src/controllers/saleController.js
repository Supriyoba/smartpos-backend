import pool from '../config/db.js';

export const createSale = async (req, res) => {
  const { product_id, quantity } = req.body;
  const product = await pool.query('SELECT price, stock FROM products WHERE id=$1', [product_id]);

  if (product.rows.length === 0) return res.status(404).json({ message: 'Product not found' });
  const { price, stock } = product.rows[0];
  if (stock < quantity) return res.status(400).json({ message: 'Not enough stock' });

  const total = price * quantity;

  await pool.query('BEGIN');
  await pool.query(
    'INSERT INTO sales (product_id, quantity, total, date) VALUES ($1,$2,$3,NOW())',
    [product_id, quantity, total]
  );
  await pool.query('UPDATE products SET stock = stock - $1 WHERE id=$2', [quantity, product_id]);
  await pool.query('COMMIT');

  res.status(201).json({ message: 'Sale recorded', total });
};

export const getSales = async (req, res) => {
  const result = await pool.query('SELECT * FROM sales ORDER BY date DESC');
  res.json(result.rows);
};

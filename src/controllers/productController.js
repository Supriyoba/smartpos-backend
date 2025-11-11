import pool from '../config/db.js';

export const getProducts = async (req, res) => {
  const result = await pool.query('SELECT * FROM products ORDER BY id DESC');
  res.json(result.rows);
};

export const createProduct = async (req, res) => {
  const { name, price, stock, category } = req.body;
  const result = await pool.query(
    'INSERT INTO products (name, price, stock, category) VALUES ($1,$2,$3,$4) RETURNING *',
    [name, price, stock, category]
  );
  res.status(201).json(result.rows[0]);
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, stock, category } = req.body;
  const result = await pool.query(
    'UPDATE products SET name=$1, price=$2, stock=$3, category=$4 WHERE id=$5 RETURNING *',
    [name, price, stock, category, id]
  );
  res.json(result.rows[0]);
};

export const deleteProduct = async (req, res) => {
  await pool.query('DELETE FROM products WHERE id=$1', [req.params.id]);
  res.json({ message: 'Product deleted' });
};

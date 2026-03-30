import { pool } from '../config/db.js';
import type { MedicalItem } from '../interfaces/itemInterface.js';

export const getSupplies = async (): Promise<MedicalItem[]> => {
  const result = await pool.query('SELECT * FROM medical_supplies ORDER BY id ASC');
  return result.rows;
};

export const addSupply = async (item: MedicalItem): Promise<MedicalItem> => {
  const { name, category, quantity, price } = item;
  const result = await pool.query(
    'INSERT INTO medical_supplies (name, category, quantity, price) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, category, quantity, price]
  );
  return result.rows[0];
};

export const updateSupplyQuantity = async (id: number, quantity: number): Promise<MedicalItem | null> => {
  const result = await pool.query(
    'UPDATE medical_supplies SET quantity = $1 WHERE id = $2 RETURNING *',
    [quantity, id]
  );
  return result.rows.length ? result.rows[0] : null;
};

export const deleteSupply = async (id: number): Promise<boolean> => {
  const result = await pool.query('DELETE FROM medical_supplies WHERE id = $1 RETURNING *', [id]);
  return result.rows.length > 0;
};
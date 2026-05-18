import { Request, Response } from "express";
import { pool } from "../db/db";

// CREATE
export const createSnippet = async (req: Request, res: Response) => {
  const { title, language, code, tags, is_public } = req.body;

  const result = await pool.query(
    `INSERT INTO snippets (title, language, code, tags, is_public)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [title, language, code, tags, is_public]
  );

  res.status(201).json(result.rows[0]);
};

// READ ALL
export const getSnippets = async (_req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM snippets ORDER BY id DESC");
  res.json(result.rows);
};

// READ ONE
export const getSnippetById = async (req: Request, res: Response) => {
  const result = await pool.query(
    "SELECT * FROM snippets WHERE id = $1",
    [req.params.id]
  );

  res.json(result.rows[0]);
};

// UPDATE
export const updateSnippet = async (req: Request, res: Response) => {
  const { title, language, code, tags, is_public } = req.body;

  const result = await pool.query(
    `UPDATE snippets
     SET title=$1, language=$2, code=$3, tags=$4, is_public=$5
     WHERE id=$6
     RETURNING *`,
    [title, language, code, tags, is_public, req.params.id]
  );

  res.json(result.rows[0]);
};

// DELETE
export const deleteSnippet = async (req: Request, res: Response) => {
  await pool.query("DELETE FROM snippets WHERE id=$1", [req.params.id]);
  res.json({ message: "Snippet deleted" });
};
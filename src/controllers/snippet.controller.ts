import { Request, Response } from "express";
import { pool } from "../db/db";

// CREATE SNIPPET
const createSnippet = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, language, code, tags, is_public } = req.body;

    // Basic validation
    if (!title || !language || !code) {
      res.status(400).json({
        success: false,
        message: "Title, language, and code are required",
      });
      return;
    }

    const result = await pool.query(
      `
      INSERT INTO snippets (
        title,
        language,
        code,
        tags,
        is_public
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [title, language, code, tags, is_public],
    );

    res.status(201).json({
      success: true,
      message: "Snippet created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("CREATE SNIPPET ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET ALL SNIPPETS
const getSnippets = async (_req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `
      SELECT * FROM snippets
      ORDER BY id DESC
      `,
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("GET SNIPPETS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET SINGLE SNIPPET
const getSnippetById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT * FROM snippets
      WHERE id = $1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Snippet not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error("GET SINGLE SNIPPET ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// UPDATE SNIPPET
const updateSnippet = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, language, code, tags, is_public } = req.body;

    const result = await pool.query(
      `
      UPDATE snippets
      SET
        title = $1,
        language = $2,
        code = $3,
        tags = $4,
        is_public = $5
      WHERE id = $6
      RETURNING *
      `,
      [title, language, code, tags, is_public, id],
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Snippet not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Snippet updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("UPDATE SNIPPET ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE SNIPPET
const deleteSnippet = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM snippets
      WHERE id = $1
      RETURNING *
      `,
      [id],
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Snippet not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Snippet deleted successfully",
    });
  } catch (error) {
    console.error("DELETE SNIPPET ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export{
  createSnippet,
  getSnippetById,
  getSnippets,
  updateSnippet,
  deleteSnippet,
  
}
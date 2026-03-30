import type { Request, Response } from 'express';
import * as inventoryService from '../services/inventoryService.js';

export const getAllItems = async (req: Request, res: Response): Promise<void> => {
    try {
      const items = await inventoryService.getSupplies();
      res.status(200).json(items);
    } catch (error: any) {
      console.log(error);
      res.status(500).json({ error: "Error al obtener el inventario hospitalario" });
    }
};

export const createItem = async (req: Request, res: Response): Promise<void> => {
    try {
        const newItem = await inventoryService.addSupply(req.body);
        res.status(201).json(newItem);
    } catch (error: any) {
      console.log(error);
      res.status(500).json({ error: "Error al registrar el suministro" });
    }
};

export const updateStock = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = Number.parseInt(req.params.id as string);
        const { quantity } = req.body;
        
        const updatedItem = await inventoryService.updateSupplyQuantity(id, quantity);
        if (!updatedItem) {
            res.status(404).json({ message: "Suministro no encontrado en la base de datos" });
            return;
        }
        res.status(200).json(updatedItem);
    } catch (error: any) {
      console.log(error);
      res.status(500).json({ error: "Error al actualizar el stock" });
    }
};

export const removeItem = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = Number.parseInt(req.params.id as string);
        const success = await inventoryService.deleteSupply(id);
        
        if (!success) {
            res.status(404).json({ message: "Suministro no encontrado" });
            return;
        }
        res.status(200).json({ message: "Suministro médico retirado del inventario exitosamente" });
    } catch (error: any) {
      console.log(error);
      res.status(500).json({ error: "Error al eliminar el registro" });
    }
};
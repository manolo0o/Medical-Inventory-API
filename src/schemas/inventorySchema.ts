import Joi from 'joi';

// Esquema para la CREACIÓN de un producto
export const createItemSchema = Joi.object({
    name: Joi.string().min(3).max(100).required().messages({
        'string.empty': 'El nombre del suministro no puede estar vacío',
        'string.min': 'El nombre debe tener al menos 3 caracteres',
        'string.max': 'El nombre no puede exceder los 100 caracteres'      
    }),
    category: Joi.string().valid('Diagnóstico', 'Consumibles', 'Cirugía', 'Protección').required(),
    quantity: Joi.number().integer().min(0).required().messages({
        'number.min': 'El stock no puede ser un valor negativo'
    }),
    price: Joi.number().positive().required().messages({
        'number.positive': 'El precio debe ser un número mayor a cero'
    })
});

// Esquema para la ACTUALIZACIÓN de stock (solo validamos la cantidad)
export const updateStockSchema = Joi.object({
    quantity: Joi.number().integer().min(0).required()
});
const { Producto } = require("../models");

class ProductoDAO {
  constructor() { }

  async crearProducto(nombre, precio, cantidad, descripcion) {
    try {
      const producto = await Producto.create({ nombre, precio, cantidad, descripcion });
      return producto;
    } catch (error) {
      throw error;
    }
  }

  async obtenerProductos() {
    try {
      const productos = await Producto.findAll();
      return productos;
    } catch (error) {
      throw error;
    }
  }

  async obtenerProductoPorId(id) {
    try {
      const producto = await Producto.findByPk(id);
      return producto;
    } catch (error) {
      throw error;
    }
  }

  async actualizarProducto(id, nombre, precio, cantidad, descripcion) {
    try {
      await Producto.update({ nombre, precio, cantidad, descripcion }, { where: { id } });
      const producto = await Producto.findByPk(id);
      return producto;
    } catch (error) {
      throw error;
    }
  }

  async eliminarProducto(id) {
    try {
      const producto = await Producto.findByPk(id);

      if (!producto) {
        throw new Error("No se encontro el producto.");
      }

      await producto.destroy();

      return "Producto eliminado con exito.";
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new ProductoDAO();

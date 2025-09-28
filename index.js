const ProductoDAO = require("./dataAccess/productoDAO");
const VentaDAO = require('./dataAccess/ventaDAO');
const ProductoVentaDAO = require('./dataAccess/productoVentaDAO');
const { sequelize } = require('./models');

//Función asincrónica para realizar transacciones
async function realizarTransacciones() {
    try {
        //Sincronizar los modelos con la base de datos
        await sequelize.sync();

        //Crear un producto
        const producto = await ProductoDAO.crearProducto('Producto 1', 10.99, 50, 'Producto recién llegado');
        console.log('Producto creado:', producto.toJSON());

        //Crear una venta
        const venta = await VentaDAO.crearVenta(100.0, 15.0);
        console.log('Venta creada:', venta.toJSON());

        //Crear un productoVenta asociado a la enta y al producto
        const productoVenta = await ProductoVentaDAO.crearProductoVenta(
            venta.id, //ID de la venta
            producto.id, //ID del producto
            3, //Cantidad vendida
            32.97, //Subtotal
            10.99 //Precio de venta
        );
        console.log('ProductoVenta creado:', productoVenta.toJSON());

        //Leer productos y ventas
        const productos = await ProductoDAO.obtenerProductos();
        console.log('Productos:', productos);

        const ventas = await VentaDAO.obtenerVentas();
        console.log('Ventas:', ventas);

        //Actualizar un producto
        await ProductoDAO.actualizarProducto(producto.id, 'Producto Actualizado', 15.99, 40, 'Se actualizó el producto');
        console.log('Producto actualizado');

        //Eliminar una venta
        await VentaDAO.eliminarVenta(venta.id);
        console.log('Venta eliminada');

        //Obtener todas las ventas nuevamente
        const ventasActualizadas = await VentaDAO.obtenerVentas();
        console.log('Ventas actualizadas:', ventasActualizadas);
    } catch (error) {
        console.error('Error en las transacciones:', error);
    } finally {
        //Cierra la conexión a la base de datos cuando todas las transacciones se han terminado
        await sequelize.close();
    }
}

//Ejecuta las transacciones
realizarTransacciones();

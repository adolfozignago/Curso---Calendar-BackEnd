// db user: mern_user
// db password: TpFxQGDO0MH6B0bU

const mongoose = require('mongoose');

const dbConnection = async () => {

    try {
        await mongoose.connect(process.env.DB_CONN);
        console.log('Conexión con DB');

    } catch (error) {
        console.log(error);
        throw new Error('Error al iniciar DB');
    }

}

module.exports = {
    dbConnection
}
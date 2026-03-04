const { response } = require("express");
const Evento = require('../models/Evento');

// Get event
const getEvents = async (req, res = response) => {

    const eventos = await Evento.find().populate('user', 'name');

    res.json({
        ok: true,
        eventos: eventos
    });
}

// Add event
const createEvent = async (req, res = response) => {

    const evento = new Evento(req.body);

    try {
        evento.user = req.uid;
        const eventSaved = await evento.save();

        res.json({
            ok: true,
            evento: eventSaved
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Problemas al crear un evento'
        });
    }
}

// Update event
const updateEvent = async (req, res = response) => {

    const eventId = req.params.id;
    const uid = req.uid;

    try {
        const evento = await Evento.findById(eventId);

        if (!evento) {
            return res.status(404).json({
                ok: false,
                msg: 'Evento no existe'
            });
        }
        if (evento.user.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: 'No tiene permisos para eliminar el evento'
            });
        }
        const newEvent = {
            ...req.body,
            user: uid
        }

        const eventUpdated = await Evento.findByIdAndUpdate(eventId, newEvent, { new: true });
        res.json({
            ok: true,
            evento: eventUpdated
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Problemas al actualizar un evento'
        });

    }
}

// Delete event
const deleteEvent = async (req, res = response) => {

    const eventId = req.params.id;
    const uid = req.uid;

    try {
        const evento = await Evento.findById(eventId);

        if (!evento) {
            return res.status(404).json({
                ok: false,
                msg: 'Evento no existe'
            });
        }
        if (evento.user.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: 'No tiene permisos para modificar el evento'
            });
        }

        await Evento.findByIdAndDelete(eventId);
        res.json({ ok: true });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Problemas al actualizar un evento'
        });

    }
}


module.exports = {
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent
}

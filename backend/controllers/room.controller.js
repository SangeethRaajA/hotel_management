const Room = require('../models/room.model');

exports.createRoom = async (req, res) => {
    try {
        const room = new Room(req.body);
        const data = await room.save();
        return res.json({ data });
    } catch {
        return res.status(400).json({ error: 'error' });
    }
};

exports.read = (req, res) => res.json(req.category);

exports.remove = async (req, res) => {
    try {
        await req.room.deleteOne();
        return res.json({ message: 'Room deleted' });
    } catch {
        return res.status(400).json({ error: 'Can not delete' });
    }
};

exports.list = async (req, res) => {
    try {
        return res.json(await Room.find().exec());
    } catch {
        return res.status(400).json({ error: 'Can not view' });
    }
};

exports.update = async (req, res) => {
    try {
        const room = req.room;
        room.name = req.body.name;
        return res.json(await room.save());
    } catch {
        return res.status(400).json({ error: 'Can not update' });
    }
};

exports.orderById = async (req, res, next, id) => {
    try {
        req.room = await Room.findById(id).exec();
    } catch {
        return res.status(400).json({ error: 'Room does not exist' });
    }
    if (!req.room) return res.status(400).json({ error: 'Room does not exist' });
    return next();
};

exports.getOrderById = (req, res) => {
    return Room.findById(req.params.categoryId)
        .then(room => res.json(room))
        .catch(() => res.status(400).json('Error finding room'));
};

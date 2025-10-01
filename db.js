const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://sdev255:dbUserPassword@cluster0.z5icxvy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {useNewUrlParser: true});

module.exports = mongoose
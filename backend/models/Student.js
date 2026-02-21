const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    course: { type: String, required: true },
    allowance: { type: Number, required: true },
    gpa: { type: Number, required: true }
}, { timestamps: true });

// FIX: Ensure this is a standard function (not () => {})
studentSchema.pre('save', function(next) {
    try {
        console.log(`Saving student: ${this.name}`);
        
        if (this.gpa) {
            this.gpa = Math.round(this.gpa * 100) / 100;
        }
        
        // Only call next() if it is passed as an argument
        if (typeof next === 'function') {
            next();
        }
    } catch (error) {
        next(error);
    }
});

module.exports = mongoose.model('Student', studentSchema);
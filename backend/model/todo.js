const mongoose = require('mongoose');
const todoSchema = new mongoose.Schema({
  text: { 
    type: String, 
    required: true, 
    trim: true 
  },
  completed: { 
    type: Boolean, 
    default: false 
  },
  orderNo: { 
    type: Number, 
    default: 0 
  }
}, { 
  timestamps: true 
});

//auto increment
todoSchema.pre('save', async function (next) {
  if (this.isNew) {
    const lastTodo = await mongoose.model('Todo')
      .findOne({})
      .sort({ orderNo: -1 }); 
    if (lastTodo) {
      this.orderNo = lastTodo.orderNo + 1;
    } else {
      this.orderNo = 1; 
    }
  }
  next();
});

const Todo = mongoose.model('Todo', todoSchema);
module.exports = Todo;

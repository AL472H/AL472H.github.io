const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { TASK_CONSTRAINTS } = require('./Task');

const taskSchema = new mongoose.Schema(
  {
    taskID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: TASK_CONSTRAINTS.ID_MAX_LENGTH,
      index: true,
    },
    taskName: {
      type: String,
      required: true,
      trim: true,
      maxlength: TASK_CONSTRAINTS.NAME_MAX_LENGTH,
    },
    taskDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: TASK_CONSTRAINTS.DESC_MAX_LENGTH,
    },
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  hash: { type: String, required: true },
  salt: { type: String, required: true },
});

userSchema.methods.setPassword = function (password) {
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hash = crypto
    .pbkdf2Sync(password, this.salt, 10000, 64, 'sha512')
    .toString('hex');
};

userSchema.methods.validPassword = function (password) {
  const hash = crypto
    .pbkdf2Sync(password, this.salt, 10000, 64, 'sha512')
    .toString('hex');
  return this.hash === hash;
};

userSchema.methods.generateJwt = function () {
  return jwt.sign(
    { _id: this._id, username: this.username },
    process.env.JWT_SECRET || 'cs499_super_secret_signing_key_2026',
    { expiresIn: '1h' }
  );
};

const TaskModel = mongoose.model('Task', taskSchema);
const UserModel = mongoose.model('User', userSchema);

module.exports = { TaskModel, UserModel };




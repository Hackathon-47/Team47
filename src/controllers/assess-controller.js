const someFunction = (req, res) => {
  res.json({ message: 'API is working!' });
};

// Make sure to export all controller functions
module.exports = {
  someFunction
};
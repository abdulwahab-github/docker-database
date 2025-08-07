module.exports.validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: true });
    if (error) {
      const firstError = error?.details?.[0]?.message;
      return res.status(400).send({ error: firstError });
    }
    next();
  };
};

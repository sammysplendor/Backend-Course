export const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const issues = result.error?.issues ?? result.error?.errors ?? [];
      const errorMessage = issues.length
        ? issues.map((err) => err.message).join(", ")
        : "Invalid request payload";

      return res.status(400).json({ message: errorMessage });
    }

    req.body = result.data;
    next();
  };
};

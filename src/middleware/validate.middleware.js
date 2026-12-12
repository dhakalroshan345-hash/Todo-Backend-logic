import AppError from '../utils/error.js';

const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse({
        body: req.body,
        query: req.query
    });

    if (!result.success) {
        return next(
            new AppError(
                result.error.issues.map(issue => issue.message).join(', '),
                400
            )
        );
    }

    req.validated = result.data;
    next();
};

export default validate;
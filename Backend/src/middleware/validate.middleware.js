
import AppError from '../utils/error.js';

const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params
    });

    if (!result.success) {
        const errorMessage = result.error.issues
            .map(issue => {
                const field = issue.path.join('.');
                return `${field}: ${issue.message}`;
            })
            .join(', ');

        return next(new AppError(errorMessage, 400));
    }

    req.validated = result.data;

    next();
};

export default validate;

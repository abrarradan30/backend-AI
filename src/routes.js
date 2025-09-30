const routes = (handler) => [
    {
        method: 'POST',
        path: '/predict',
        handler: handler.getPredictResult,
        option: {
            payload: {
                allow: 'multipart/form-data',
                multipart: true,
            }
        }
    },
];

module.exports = routes;
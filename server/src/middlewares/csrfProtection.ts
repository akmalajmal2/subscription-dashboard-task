import csrf from "csrf";

const csrfProtection = csrf({ cookie: true });

export default csrfProtection;

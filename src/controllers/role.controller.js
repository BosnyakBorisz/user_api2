const roleService = require('../services/role.service');
//const roleService = require('../services/auth.service');
module.exports = {
    list: async (req, res) =>{
        res.json(await roleService.getAll());
    }
};
const cds = require('@sap/cds');
const { DELETE } = require('@sap/cds/lib/ql/cds-ql');
const { results } = require('@sap/cds/lib/utils/cds-utils');
const { Books } = cds.entities;

module.exports = srv => {

    const db = cds.db;

    srv.before('CREATE', 'BooksSet', async (req, resp) => { 
        if( req.data.price < 0) {
            return req.error(400, 'Price cannot be negative');
        }
    })


    // //READ
    // srv.on('READ', 'BooksSet', async (req, resp) => {

    //     results = [];
    //     results = await db.run(SELECT.from(Books).where({ID: req.data.ID}));
    //     return results;
    //  });

    //CREATE
    srv.on('CREATE', 'BooksSet', async (req, resp) => {

        results = [];
        results = await db.run(INSERT.into(Books).entries(req.data))
            .then((resolve, reject) => {
                if (resolve) {
                    return req.data;
                } else {
                    return req.error(400, 'Failed to create the record');
                }
            })
            .catch(err => {
                return req.error(500, 'Internal Server Error' + err.toString());
            });
        return results;

    });

    //UPDATE
    srv.on('UPDATE', 'BooksSet', async (req, resp) => {
        results = [];
        results = await db.run(UPDATE(Books).set(req.data).where({ ID: req.data.ID })
            )
            .then((resolve) => {
                if (resolve) {
                    return req.data;
                } else {
                    return req.error(400, 'Failed to update the record');}
                
            })
            .catch(err => {
                return req.error(500, 'Internal Server Error' + err.toString());
            });
            return results;
    });

    srv.after('UPDATE', 'BooksSet', (data)=>{
        console.log( `Books Update: ${data.ID}`);
    });
    //DELETE
    srv.on('DELETE', 'BooksSet', async (req, resp) => { 
        results = [];
        results = await db.run(DELETE.from(Books).where({ID: req.data.ID}))
        .then((resolve, reject) => { 
            if(resolve) {
                return req.data;
            }else{
                return req.error(400, 'Failed to delete the record');
            }
        })
        .catch(err => { 
            return req.error(500, 'Internal Server Error' + err.toString());
        });

        return results;
    })

}
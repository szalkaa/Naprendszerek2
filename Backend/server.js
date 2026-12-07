import express from 'express'
import mysql from 'mysql2/promise'
const app = express();

const pool = mysql.createPool(
    {
        host: `localhost`,
        user: `root`,
        password: ``,
        database: `naprendszer`,
        port: 3307
    }
);

app.use(express.json())


app.get('/bolygok', (req, res) =>{
    const sql = "SELECT * FROM bolygok"

    pool.query(sql, (err,result) =>{
        if (err){
            return res.status(500).json({
                error: "szerverhiba"
            });
        }

        res.status(200).json(result);
    })

})

app.delete('/api/torles', async (req, res)=>{

    const {id} = req.body
   
    try{
        const sql = "DELETE FROM bolygok WHERE bolygo_id = ?;"
        const [rows] = await pool.query(sql, [id])    
        if (rows.affectedRows === 0) {
            return res.status(404).json("Nincs ilyen id")
        }
        res.status(200).json(rows)
    }catch(err){
        res.status(500).json(err)
    }
   
})

app.post('/ujbolygo', async (req, res) => {

    try {

        const {
            neve,
            tipus_id,
            tomeg,
            egyenlitori_sugar,
            holdak_szama,
            nap_tavolsag,
            fold_tavolsag,
            leiras,
            url
        } = req.body;

        if (!neve) {
            return res.status(400).json("Nev megadasa kotelezo");
        }

        const sql = `
        INSERT INTO bolygok
        (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const [rows] = await pool.query(sql, [
            neve,
            tipus_id,
            tomeg,
            egyenlitori_sugar,
            holdak_szama,
            nap_tavolsag,
            fold_tavolsag,
            leiras,
            url
        ]);

        res.status(201).json(rows);

    } catch (err) {

        console.error(err);
        res.status(500).json(err);

    }

});
app.get ('/api/tipus/:szoveg',(req, res)=>{

    const {szoveg} = req.params
    const sql = "SELECT * FROM bolygo_tipusok WHERE (tipus_neve LIKE ?)"
    const searchPattern = `%${szoveg}%`
    pool.query(sql, [searchPattern], (err, result) =>{
        if (err) console.log(err)       
        else res.send(result)
    });
})

app.listen((3000), ()=>{
    console.log("http://localhost:3000")
});
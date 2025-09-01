
import react, { useEffect, useState, useCallback } from "react";
import ReactDom from "react-dom/client";


const Numy = (() => {
    const [length, setlength] = useState(10);
    const [password, setpassword] = useState("vftdtty");
    const [number, setnumber] = useState(false);
    const [character, setcharacter] = useState(false);

    function Generate() {
        let str = 'abcdefghijklmnopqrstuvwxyzABCDEFJHIJKLMNOPQRSTUVWXYZ';
        let char = '!@#$%^&*()_++{}":?><';
        let num = '0123456789';
        if (number == true) {
            str += num;
        }
        if (character == true) {
            str += char;
        }

        let pass = '';
        for (let i = 0; i < length; i++) {
            pass += str[Math.floor(Math.random() * str.length)];
        }

        setpassword(pass);
    };

useEffect(() =>
    Generate(), [length, number])




return (
    < >
        <div id="vv" >
            <h1>{password}
            </h1>
            <div className="maiin">
                <input type="range" min={5} max={30} onChange={(e) => setlength(e.target.value)} />
                <label>Length({length})  </label>
                <input type="checkbox" onChange={() => setnumber(true)} />
                <label>Numbers</label>
                <input type="checkbox" onChange={() => setcharacter(true)} />
                <label>Character</label>

            </div>
        </div>





    </>


)




});

const rr = ReactDom.createRoot(document.getElementById('root'));
rr.render(<Numy></Numy>)
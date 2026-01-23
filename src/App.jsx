import {useEffect, useState} from 'react'
import './App.css'
import chords from './assets/chrods.json'
import scales from './assets/scales.json'
import {noteToNumber} from "./assets/chords.js";
import ListItem from "./components/ListItem.jsx";

function App() {

    /*
    const [notes, setNotes] = useState([]);
    function addNote(note) {
        setNotes([...notes, note]);
    }
     */

    const [inputs, setInputs] = useState(['', '', '']);
    const [chordList, setChordList] = useState([]);
    const [mode, setMode] = useState(0);

    function addInput() {
        if(inputs.length >= 7) return;
        setInputs([...inputs, ''])
    }

    function switchMode() {
        setMode(mode => mode === 0 ? 1 : 0);
    }

    function setInputValue(e, index) {

        const validInputs = ['', 'C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'];

        const found = validInputs.filter((note) => note.toLowerCase() === e.target.value.toLowerCase());

        if (found.length === 1) {
            setInputs(function () {
                const newInputs = [...inputs];
                newInputs[index] = found[0];
                return newInputs;
            });
        }
    }

    useEffect(() => {
        const filteredChords = chords.filter((chord) => {
            return inputs.every((input) => {
                if (!input) return true;
                
                const noteInput = noteToNumber(input);
                return chord.chord.includes(noteInput[0]) || chord.chord.includes(noteInput[1]);
            });
        });
        setChordList(filteredChords);
    }, [inputs]);


    return (
        <>
            <div className="container">
                {mode === 0 ? "JAAA" : "NEIIIN"}
                <div className="input-container">
                    { inputs.map((input, index) => (
                        <input className="note-input" key={index} value={input}
                               onChange={(e) => setInputValue(e, index)} />
                    )) }
                    <button onClick={() => addInput()}>add Note</button>
                </div>

                <button onClick={() => switchMode()}>Mode</button>

                { chordList.map((chord) => (
                    <ListItem key={chord.name} name={chord.name} chord={chord.chord}></ListItem>
                )) }

            </div>
        </>
    )
}

export default App

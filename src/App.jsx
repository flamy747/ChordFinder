import {useEffect, useState} from 'react'
import './App.css'
import chords from './assets/chrods.json'
import scales from './assets/scales.json'
import {noteToNumber} from "./assets/chords.js";
import ListChord from "./components/ListChord.jsx";
import ListScale from "./components/ListScale.jsx";

function App() {

    /*
    const [notes, setNotes] = useState([]);
    function addNote(note) {
        setNotes([...notes, note]);
    }
     */

    const [inputs, setInputs] = useState(['', '', '']);
    const [chordList, setChordList] = useState([]);
    const [scaleList, setScaleList] = useState([]);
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
        if (mode === 0) {
            const filteredChords = chords.filter((chord) => {
                return inputs.every((input) => {
                    if (!input) return true;

                    const noteInput = noteToNumber(input);
                    return chord.chord.includes(noteInput[0]) || chord.chord.includes(noteInput[1]);
                });
            });
            setChordList(filteredChords);
        } else {
            const filteredScales = scales.filter((scale) => {
                return inputs.every((input) => {
                    if (!input) return true;

                    const noteInput = noteToNumber(input);
                    return scale.scale.includes(noteInput[0]) || scale.scale.includes(noteInput[1]);
                });
            });
            console.log(filteredScales);
            setScaleList(filteredScales);
        }
    }, [inputs, mode]);


    return (
        <>
            <div className="container">
                <div className="input-container">
                    { inputs.map((input, index) => (
                        <input className="note-input" key={index} value={input}
                               onChange={(e) => setInputValue(e, index)} />
                    )) }
                    <button onClick={() => addInput()}>add Note</button>
                </div>

                <button onClick={() => switchMode()}>{mode === 0 ? "Chord" : "Scale"}</button>

                { mode === 0 && chordList.map((chord) => (
                    <ListChord key={chord.name} name={chord.name} chord={chord.chord}></ListChord>
                )) }

                { mode === 1 && scaleList.map((scale) => (
                    <ListScale key={scale.name} name={scale.name} scale={scale.scale}></ListScale>
                )) }

            </div>
        </>
    )
}

export default App

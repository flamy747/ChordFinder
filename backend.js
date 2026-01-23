const tones = [1,2,3,4,5,6,7,8,9,10,11,12];
const chordTypes = [
    {
        name: "Major",
        calc: (start) => {
            return [start, start + 4, start + 7];
        },
    },
    {
        name: "Minor",
        calc: (start) => {
            return [start, start + 3, start + 7];
        },
    },
    {
        name: "Diminished",
        calc: (start) => {
            return [start, start + 3, start + 6];
        },
    },
    {
        name: "Augmented",
        calc: (start) => {
            return [start, start + 4, start + 8];
        },
    },
    {
        name: "Suspended 2",
        calc: (start) => {
            return [start, start + 2, start + 7];
        },
    },
    {
        name: "Suspended 4",
        calc: (start) => {
            return [start, start + 5, start + 7];
        },
    },
    {
        name: "Dominant 7",
        calc: (start) => {
            return [start, start + 4, start + 7, start + 10];
        },
    },
    {
        name: "Major 7",
        calc: (start) => {
            return [start, start + 4, start + 7, start + 11];
        },
    },
    {
        name: "Minor 7",
        calc: (start) => {
            return [start, start + 3, start + 7, start + 10];
        },
    },
]

function genName(tone, type) {
    switch (tone) {
        case 1:
            tone = "C";
            break;
        case 2:
            tone = "C#/Db";
            break;
        case 3:
            tone = "D";
            break;
        case 4:
            tone = "D#/Eb";
            break;
        case 5:
            tone = "E";
            break;
        case 6:
            tone = "F";
            break;
        case 7:
            tone = "F#/Gb";
            break;
        case 8:
            tone = "G";
            break;
        case 9:
            tone = "G#/Ab";
            break;
        case 10:
            tone = "A";
            break;
        case 11:
            tone = "A#/Bb";
            break;
        case 12:
            tone = "B";
    }
    return tone + " " + type.name;
}

const chords = [];
tones.forEach(tone => {
    chordTypes.forEach(type => {
        chords.push({
            name: genName(tone, type),
            chord: type.calc(tone),
        })
    })
})



const scaleTypes = [
    {
        name: "Major",
        calc: (start) => {
            return [start, start + 2, start + 4, start + 5, start + 7, start + 9, start + 11, start + 12];
        },
    },
]

const scales = [];
tones.forEach(tone => {
    scaleTypes.forEach(type => {
        scales.push({
            name: genName(tone, type),
            scale: type.calc(tone),
        })
    })
})

console.log(JSON.stringify(scales))
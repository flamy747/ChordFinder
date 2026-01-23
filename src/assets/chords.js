export function noteToNumber(note) {
    switch (note) {
        case 'C':
            return [1, 13];
        case 'C#':
        case 'Db':
            return [2, 14];
        case 'D':
            return [3, 15];
        case 'D#':
        case 'Eb':
            return [4, 16];
        case 'E':
            return [5, 17];
        case 'F':
            return [6, 18];
        case 'F#':
        case 'Gb':
            return [7, 19];
        case 'G':
            return [8, 20];
        case 'G#':
        case 'Ab':
            return [9, 21];
        case 'A':
            return [10, 22];
        case 'A#':
        case 'Bb':
            return [11, 23];
        case 'B':
            return [12, 24];
        default:
            return [];
    }
}

export function numberToNote(number) {
    switch (number) {
        case 1:
        case 13:
            return ['C'];
        case 2:
        case 14:
            return ['C#'];
        case 3:
        case 15:
            return ['D'];
        case 4:
        case 16:
            return ['D#'];
        case 5:
        case 17:
            return ['E'];
        case 6:
        case 18:
            return ['F'];
        case 7:
        case 19:
            return ['F#'];
        case 8:
        case 20:
            return ['G'];
        case 9:
        case 21:
            return ['G#'];
        case 10:
        case 22:
            return ['A'];
        case 11:
        case 23:
            return ['A#'];
        case 12:
        case 24:
            return ['B'];
        default:
            return [];
    }
}

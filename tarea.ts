const useState = (value: String) => {
    return [value, (newValue: String) => { console.log(newValue); },] as const;
};

const [name, setName] = useState('Goku');
console.log(name);       // Goku
setName('Vegeta');       // Imprime "Vegeta"
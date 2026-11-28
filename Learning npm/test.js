const {format} = await import('date-fns');
const {v4: uuidv4} = await import('uuid');

console.log(format(new Date(), 'dd-MM-yyy HH:mm:ss'));
console.log(uuidv4());
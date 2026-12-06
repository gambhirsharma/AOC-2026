const file_loc = "../data/first.txt"
const file = Bun.file(file_loc)
const text = await file.text()

const data: number[] = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 )
    .map(Number)


const count = new Map<number, number>()
for (const num of data){
    count.set(num, (count.get(num)?? 0) + 1)
}

// solution for one top number
const top3 = [...count.entries()]
    .sort((a,b)=> b[1] - a[1])
    .slice(0,3)

const low3 = [...count.entries()]
    .sort((a,b) => a[1] - b[1])
    .slice(0,3)

const low3Numbers = low3.map(([num]) => num)
const low3Product = low3Numbers.reduce((acc, num) => acc * num, 1)

// console.log(`low 3: ${low3}`)
console.log(`low 3 product ${low3Product}`)

const top3Numbers = top3.map(([num]) => num)

const top3Product = top3Numbers.reduce((acc, num) => acc * num, 1);

console.log(top3Product);


// console.log(top3Number)
// console.log(top3)
// console.log(count)

// console.log(data)

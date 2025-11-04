// Check if a Character is Uppercase, Lowercase, Digit, or Special Character
// process.stdin.on('data',(chunks)=>{
//     const asciiOfChar=chunks.toString().charCodeAt(0)
//     let charType
//     if(asciiOfChar>=97 && asciiOfChar<=122)
//        charType='LowerCase'
//     else if(asciiOfChar>=65 && asciiOfChar<=90)
//         charType='UpperCase'
//     else if(asciiOfChar>=48 && asciiOfChar<=57)
//         charType='Digit'
//     else
//         charType='Special Character'

//     process.stdout.write(`${charType} \n`)
// })

// Check Triangle Type Using Sides and Angles
process.stdin.on('data',(chunks)=>{
    let [s1,s2,s3]=chunks.toString().split(' ')
    s1=parseInt(s1)
    s2=parseInt(s2)
    s3=parseInt(s3)
    // let max=([s1,s2,s3].sort((a,b)=>a-b))[2]
    let triangleType
    if(s1==s2 && s2==s3)
       triangleType='Equilateral'
    else if(s1==s2 || s2==s3 || s1==s3)
        triangleType='Isosceles'
    else if(s1**2+s2**2 === s3**2 || s1**2+s1**2 === s2**2 || s3**2+s2**2 === s1**2 )
        triangleType='Right-Angled'
    else
        triangleType='Scalene'

    process.stdout.write(`${triangleType} \n`)
})

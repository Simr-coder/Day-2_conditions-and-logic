/*// 1.Find the Maximum of Three Numbers
process.stdin.on('data',(chunks)=>{
    let [n1,n2,n3]=chunks.toString().split(' ')
    let max_num
    n1=parseInt(n1)
    n2=parseInt(n2)
    n3=parseInt(n3)
    // if(n3>=n2){
    //     if(n1>n3)
    //         max_num=n1
    //     else
    //         max_num=n3
    // }
    // else{
    //     if(n1>n2)
    //         max_num=n1
    //     else
    //         max_num=n2
    // }

    if(n3>=n2 && n3>=n1)
        max_num=n3
    else if(n2>=n3 && n2>=n1)
        max_num=n2
    else
        max_num=n1
    process.stdout.write(max_num+'\n')
})*/


/*// 2.Check if a Number is Positive, Negative, or Zero
process.stdin.on('data',(chunks)=>{
    let num=parseInt(chunks.toString())
    let typeNum
    if(num<0)
        typeNum='Negative'
    else if(num>0)
        typeNum='Positive'
    else if(num==0)
        typeNum='Zero'
    else
        typeNum='Not a Number'
    process.stdout.write(typeNum+'\n')
})*/


/*// 3.Calculate Electricity Bill*/
process.stdin.on('data',(chunks)=>{
    let [,,units]=chunks.toString().split(' ')
    units=parseInt(units)
    let Bill
    if(units<100 && units>0)
        Bill=5*units
    else if(units<=200)
        Bill=7*(units-100)+500
    else if(units<=300)
        Bill=10*(units-200)+1200
    else
        Bill=12*(units-300)+1500
    process.stdout.write(`Total Bill = ₹${Bill} \n`)
})

/*// 4.Check if a Character is a Vowel or Consonant
process.stdin.on('data',(chunks)=>{
    let char=chunks.toString()[0]
    let charType
    let allVowels='aeiou'
    if(allVowels.includes(char))
       charType='Vowel'
    else
        charType='Consonant'
    process.stdout.write(`${charType} \n`)
})*/


/*// 5.Check if a Year is a Leap Year
process.stdin.on('data',(chunks)=>{
    let year=parseInt(chunks.toString())
    let typeYear
    if(year%4 !==0 || (year%100 ===0 && year%400 !== 0))
       typeYear='Not Leap'
    else
        typeYear='Leap'
    process.stdout.write(`${typeYear} \n`)
})*/


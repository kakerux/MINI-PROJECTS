document.querySelector("#btn").addEventListener('click', async()=>{

    let Inputt=document.querySelector("#input-box").value

    let api = `https://api.dictionaryapi.dev/api/v2/entries/en/${Inputt}`

    let res= await fetch( api , { method:"GET" })

    let data = await res.json()

    console.log(data);

    let result=document.querySelector("#result")

    result.innerHTML=`
    <h1> ${data[0].word} </h1>
    <p>${data[0].phonetics[0].text}</p>

    <div id="example">
    <div id="definitionss">
    Definition:
    ${data[0].meanings[0].definitions[0].definition} 
    </div>
    
    </div>`




})
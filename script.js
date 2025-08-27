
  const result0 = document.getElementById("result"); 
  const radian0 = document.getElementById("radButton");
  let counter =0;
  let expression = "";
  let shit = 0;


  function changeText(newText) {
    result0.textContent = newText;
    expression+=newText;
    counter++;
    
  }

  function addText (newText){
    result0.textContent += newText;
    expression+=newText;
  }

  function choose (newText){
    if (counter==0){
      changeText(newText);
    }else{
      addText (newText);
    }
  }


  function reset (){
    result0.textContent="result";
    counter=0;
    expression = "";
  }

  function calculate (){
    shit =eval(expression);
    console.log("the result :");
    console.log(shit);
    console.log("the expression :");
    console.log(expression);
    if(shit > 999999999999999){
      result0.textContent = "number too big, check the console";
    }else{
    result0.textContent = shit.toString();
    }
  }

  // for the trinagular functions, and the sin cos tan 

    function changeTextSpecial(newText) {
    result0.textContent = newText;
    counter++;
    expression+="Math."+ newText;
  
    
  }

  function addTextSpecial (newText,huh){
    result0.textContent += newText;
    expression+="Math."+ newText;
   
  }



    function chooseSpecial (newText){
    if (counter==0){
      changeTextSpecial(newText);
    }else{
      addTextSpecial (newText);
    }
  }


  // for the radian and degrees : 


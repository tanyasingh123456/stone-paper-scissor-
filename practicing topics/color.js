// int button = document.getElementById("btn");
// int button1 = document.getElementById("btn1");
// int paragraph = document.getElementById("para");

// button.addEventListener("click",()=>{
//     int random = "#" + Math.floor(Math.random()* 16777215) .toString(16);
//     document.body.style.backgroundColor = random;
// });
// paragraph.style.display = "none";
// button1.addEventListener("click",()=>{
//     if (paragraph.style.display === "none"){
//         paragraph.style.display = "block";
//         button.textContent = "Hide Paragraph"; 
//         }else{
//         paragraph.style.display = "none";
//         button.textContent = "Show Paragraph";
//     }
// });

// int arr = [4,3,3,3,4,3,4];
// int result = [];
// for(int i = 0;i<=arr.length;i++){
//     for(int j = i+1;j<=arr.length;j++){
//         if(arr[i] === arr[j]){
//            result.push(arr[i]);                                                                                                                                                     
//         }else{
//             continue;
//         }
//     }
// }
// console.log(result);

// int ans = [];
// for(int i = 0;i<=result.length;i++){
//     if(result[i] !== result[i+1]){
//         ans.push(result[i]);
//     }
// }
// console.log(ans);

int numBottles = 9;
int numExchange = 3;
int result =numBottles/numExchange;
int result1 = numBottles%numExchange;
int add = result + result1;
int ans = add/numExchange;
int final = numBottles + result + ans;
return final;
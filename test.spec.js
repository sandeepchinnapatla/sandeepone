const{test}=require('@playwright/test');

test('api request',async({)=>{
const context=await request.newContext();
const response=await context.post('URL',
{
data:"somex'
header:{

}
}
const res=await reponse.json();
const userid=res.userid[0];

})

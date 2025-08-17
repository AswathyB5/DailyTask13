//  *
//  * *
//  *   *
//  *     *
//  * * * * *


for(row=1;row<=5;row++)
{
    str='';
    for(col=1;col<=row;col++)
    {
        if(row==3 && col==2 || row==4 && col==2 || row==4 && col==3)
        {
            str+="  "
        }
        else{
            str+=' *';
        }
    }
    console.log(str)
}
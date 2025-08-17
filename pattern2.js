//            *
//          *   *
//        *       *
//      *           *
//    * * * * * * * * *



for(row=1;row<=5;row++)
{
    str='';
    for(col1=row;col1<=5;col1++)
    {
        str+="  ";
    }
    
    for(col=1;col<row*2;col++)
    {
        if(col==1 || row==5 || col==2*row-1)
        {
        
         str += " *";
        }else{
            str+="  ";
        }
    }
  
    
    console.log(str)
}
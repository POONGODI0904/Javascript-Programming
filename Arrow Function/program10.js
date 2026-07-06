const calculateGrade = (mark) =>
{
    if(mark >=90)
    {
        return "A";
    }
    else if(mark >=75)
    {
        return "B";
    }
    else if(mark >=50)
    {
        return "C";
    }
    else
    {
        return "Fail";
    }
}
console.log(calculateGrade(87));
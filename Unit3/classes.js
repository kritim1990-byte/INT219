let Data="personal information";
class user{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log("Data is",Data);
    }
}
let student1=new user("kriti","abd.email.com");
let student2=new user("Aman","efg.email.com");
let teacher1=new user("Dean","hij.email.com");

class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editData(){
        Data="some new value";
    }
}
let admin1=new admin("Admin","admin@email.com");
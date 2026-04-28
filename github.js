

class GitHub{
    
    
    constructor(){

    this.client_id = "Ov23liZsjtKlTBv7DCLQ";
    this.client_secret = "155297e8487a7b8f4e627b4e607aeca5fdd67b9d";
}


// https://api.github.com/users/hibaraliyyah


async getUser(user){

    const profileResponse = await fetch(`https://api.github.com/users/${user}?client_id=${this.client_id}&client_secret=${this.client_secret}`);

    const profile = await profileResponse.json();

    return profile;




}

}
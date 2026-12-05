import { argv } from 'node:process';
// di harapkan
// - Created branch main in naslinakfili/gminnsyariah
// - Pushed to main in naslinakfili/VEXORNSL
// - Pushed to main in naslinakfili/VEXORNSL
// - Pushed to main in naslinakfili/VEXORNSL

const userName = process.argv[2];

const url = `https://api.github.com/users/${userName}/events`;

async function UserActivity() {
    try{
        const response = await fetch(url,{
            header : {
                "users-agents": "nesbrow",
            },

        });

        if (!response.ok) {
            throw new Error(`HTTP error! status:${response.status}`);
        }
        
        const data = await response.json();
        
        for(const item of data){
            const createEvent = item.type; 
  
            if(createEvent === 'CreateEvent'){
                const nameRepo = item.repo.name;
                const branch = item.payload.master_branch;
                const branchCreate = item.payload.ref_type;

                console.log(`Created ${branchCreate} ${branch} in ${nameRepo}`);
            } else if (createEvent === 'PushEvent') {
                const nameRepo = item.repo.name;
                const branch = item.payload.master_branch;
                
                console.log(`Pushed to ${branch} in ${nameRepo}`);
            }
        }

        } catch (error) {
        console.log(`terjadi kesalahan: ${error.stuck}`);
    }

}

UserActivity();
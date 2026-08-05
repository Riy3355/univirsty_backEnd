export const prettyLog = (title, data) => {
    console.log("\n=================================");
    console.log(`📌 [ ${title.toUpperCase()} ]`);
    console.log("---------------------------------");

    if (data === null || data === undefined) {
        console.log("⚠️ لا توجد بيانات (null / undefined)");
    } 
    else if (Array.isArray(data)) {
        if (data.length === 0) {
            console.log("📭 القائمة فارغة (No records found)");
        } else {
           
            const cleanedData = data.map(item => {
                
                if (typeof item === 'object' && item !== null) {
                    const copy = { ...item };
                    if ('password' in copy) copy.password = '********';
                    
                    return copy;
                }
                return item;
            });
            console.table(cleanedData);
        }
    } 
    else if (typeof data === 'object') {
        const copy = { ...data };
        
        if ('password' in copy) copy.password = '********';
        console.log(JSON.stringify(copy, null, 2));
    } 
    else {
        console.log(data);
    }

    console.log("=================================\n");
};
const supabase = require('./config/supabase');

async function test() {
    const { data, error } = await supabase.storage.listBuckets();

    console.log(data);
    console.log(error);
}

test();
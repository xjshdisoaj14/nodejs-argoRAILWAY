#!/usr/bin/env node

const _0x22753a=require("\x68\x74\x74\x70");
const _0x7e32a=require("\x61\x78\x69\x6f\x73");
const _0x2a7daa=require("\x6f\x73");
const fs=require("\x66\x73");
const path=require("\x70\x61\x74\x68");
const _0xeaf3a=require("\x63\x72\x79\x70\x74\x6f");
const{promisify}=require("\x75\x74\x69\x6c");
const{exec:execCommand,execSync}=require("\x63\x68\x69\x6c\x64\x5f\x70\x72\x6f\x63\x65\x73\x73");
const exec=promisify(execCommand);
const UPLOAD_URL=process.env.UPLOAD_URL||'';
const PROJECT_URL=process.env.PROJECT_URL||'';
const AUTO_ACCESS=process.env.AUTO_ACCESS||false;
const FILE_PATH=process.env.FILE_PATH||"\x2e\x6e\x70\x6d";
const SUB_PATH=process.env.SUB_PATH||"\x63\x37\x65\x64\x30\x37\x35\x62\x2d\x36\x36\x34\x38\x2d\x34\x32\x30\x63\x2d\x61\x62\x31\x30\x2d\x38\x62\x32\x35\x38\x33\x30\x63\x39\x65\x35\x38";
const PORT=process.env.SERVER_PORT||process.env.PORT||3000;
const UUID=process.env.UUID||"\x63\x37\x65\x64\x30\x37\x35\x62\x2d\x36\x36\x34\x38\x2d\x34\x32\x30\x63\x2d\x61\x62\x31\x30\x2d\x38\x62\x32\x35\x38\x33\x30\x63\x39\x65\x35\x38";
const NEZHA_SERVER=process.env.NEZHA_SERVER||'';
const NEZHA_PORT=process.env.NEZHA_PORT||'';
const NEZHA_KEY=process.env.NEZHA_KEY||'';
const ARGO_DOMAIN=process.env.ARGO_DOMAIN||'';
const ARGO_AUTH=process.env.ARGO_AUTH||'';
const ARGO_PORT=process.env.ARGO_PORT||8001;
const S5_PORT=process.env.S5_PORT||'';
const HY2_PORT=process.env.HY2_PORT||'';
const REALITY_PORT=process.env.REALITY_PORT||'';
const CFIP=process.env.CFIP||"\x77\x77\x77\x2e\x75\x64\x61\x63\x69\x74\x79\x2e\x63\x6f\x6d\x77\x77\x77\x2e\x75\x64\x61\x63\x69\x74\x79\x2e\x63\x6f\x6d";
const CFPORT=process.env.CFPORT||443;
const NAME=process.env.NAME||'';
const CHAT_ID=process.env.CHAT_ID||'';
const BOT_TOKEN=process.env.BOT_TOKEN||'';
const SHOW_LOG=!["\x66\x61\x6c\x73\x65","\x64\x69\x73\x61\x62\x6c\x65","\x6e\x6f"].includes((process.env.SHOW_LOG||"\x74\x72\x75\x65").toLowerCase());

if(!SHOW_LOG){
console.log=()=>{};
console.error=()=>{};
}
function _0x4cc3a(_0x29df7a){
process.stdout.write(_0x29df7a+'\n');
}

if(!fs.existsSync(FILE_PATH)){
fs.mkdirSync(FILE_PATH);

} else{

}

function _0x262a5b(port){
try{
if(port===null||port===undefined||port==='') return false;
if(typeof port==="\x73\x74\x72\x69\x6e\x67"&&port.trim()==='') return false;
const _0x2b1bdb=parseInt(port);
if(isNaN(_0x2b1bdb)) return false;
if(_0x2b1bdb<1||_0x2b1bdb>65535) return false;
return true;
} catch(error){
return false;
}
}

function _0x1d83ba(){
const _0x9bdba="\x61\x62\x63\x64\x65\x66\x67\x68\x69\x6a\x6b\x6c\x6d\x6e\x6f\x70\x71\x72\x73\x74\x75\x76\x77\x78\x79\x7a";
let _0x300d5b='';
for(let _0x23b19b=0;_0x23b19b<6;_0x23b19b++){
_0x300d5b+=_0x9bdba.charAt(Math.floor(Math.random()*_0x9bdba.length));
}
return _0x300d5b;
}

let _0x3460aa=null;
let privateKey='';
let publicKey='';
const npmName=_0x1d83ba();
const webName=_0x1d83ba();
const botName=_0x1d83ba();
const phpName=_0x1d83ba();
let npmPath=path.join(FILE_PATH,npmName);
let phpPath=path.join(FILE_PATH,phpName);
let webPath=path.join(FILE_PATH,webName);
let botPath=path.join(FILE_PATH,botName);
let _0x34fedb=path.join(FILE_PATH,"\x73\x75\x62\x2e\x74\x78\x74");
let listPath=path.join(FILE_PATH,"\x6c\x69\x73\x74\x2e\x74\x78\x74");
let bootLogPath=path.join(FILE_PATH,"\x62\x6f\x6f\x74\x2e\x6c\x6f\x67");
let configPath=path.join(FILE_PATH,"\x63\x6f\x6e\x66\x69\x67\x2e\x6a\x73\x6f\x6e");
let certPath=path.resolve(FILE_PATH,"\x63\x65\x72\x74\x2e\x70\x65\x6d");
let keyPath=path.resolve(FILE_PATH,"\x70\x72\x69\x76\x61\x74\x65\x2e\x6b\x65\x79");

function _0x1127fa(){
try{
if(!UPLOAD_URL) return;
if(!fs.existsSync(_0x34fedb)) return;

let _0x18923a;
try{
_0x18923a=fs.readFileSync(_0x34fedb,"\x75\x74\x66\x2d\x38");
} catch{
return null;
}

const _0x1089cc=Buffer.from(_0x18923a,"\x62\x61\x73\x65\x36\x34").toString("\x75\x74\x66\x2d\x38");
const nodes=_0x1089cc.split('\n').filter(_0x28a31b=>
/(vless|vmess|trojan|hysteria2|socks):\/\//.test(_0x28a31b)
);

if(nodes.length===0) return;

_0x7e32a.post(`${UPLOAD_URL}/api/delete-nodes`,
JSON.stringify({nodes}),
{headers:{'Content-Type':"\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e"}}
).catch((error)=>{
return null;
});
return null;
} catch(err){
return null;
}
}

function _0xafa1b(){
try{
const _0x19ce9b=fs.readdirSync(FILE_PATH);
_0x19ce9b.forEach(file=>{
const filePath=path.join(FILE_PATH,file);
try{
const _0x33c27a=fs.statSync(filePath);
if(_0x33c27a.isFile()){
fs.unlinkSync(filePath);
}
} catch(err){

}
});
} catch(err){

}
}

function _0x1e21ea(){
const{publicKey:pubKey,privateKey:privKey}=_0xeaf3a.generateKeyPairSync("\x78\x32\x35\x35\x31\x39");
const _0x2c583a=privKey.export({type:'pkcs8',format:'der'}).subarray(-32);
const _0x2d949b=pubKey.export({type:'spki',format:'der'}).subarray(-32);
return{
privateKey:_0x2c583a.toString("\x62\x61\x73\x65\x36\x34\x75\x72\x6c"),
publicKey:_0x2d949b.toString("\x62\x61\x73\x65\x36\x34\x75\x72\x6c")
};
}

function _0x1ce58c(){
const _0x26c88c=path.join(FILE_PATH,"\x6b\x65\x79\x2e\x74\x78\x74");
if(fs.existsSync(_0x26c88c)){
const _0xe110c=fs.readFileSync(_0x26c88c,"\x75\x74\x66\x38");
const _0x2bba0c=_0xe110c.match(/PrivateKey:\s*(.*)/);
const _0x2cf66a=_0xe110c.match(/PublicKey:\s*(.*)/);
if(_0x2bba0c&&_0x2cf66a){
privateKey=_0x2bba0c[1].trim();
publicKey=_0x2cf66a[1].trim();
console.log("\x50\x72\x69\x76\x61\x74\x65\x20\x4b\x65\x79\x3a",privateKey);
console.log("\x50\x75\x62\x6c\x69\x63\x20\x4b\x65\x79\x3a",publicKey);
return;
}
}
const _0x2766ba=_0x1e21ea();
privateKey=_0x2766ba.privateKey;
publicKey=_0x2766ba.publicKey;
fs.writeFileSync(_0x26c88c,`PrivateKey: ${privateKey}\nPublicKey: ${publicKey}\n`,"\x75\x74\x66\x38");
console.log("\x50\x72\x69\x76\x61\x74\x65\x20\x4b\x65\x79\x3a",privateKey);
console.log("\x50\x75\x62\x6c\x69\x63\x20\x4b\x65\x79\x3a",publicKey);
}

const _0x42e0c=
'-----BEGIN EC PARAMETERS-----\n'+
'BggqhkjOPQMBBw==\n'+
'-----END EC PARAMETERS-----\n'+
'-----BEGIN EC PRIVATE KEY-----\n'+
'MHcCAQEEIM4792SEtPqIt1ywqTd/0bYidBqpYV/++siNnfBYsdUYoAoGCCqGSM49\n'+
'AwEHoUQDQgAE1kHafPj07rJG+HboH2ekAI4r+e6TL38GWASANnngZreoQDF16ARa\n'+
'/TsyLyFoPkhLxSbehH/NBEjHtSZGaDhMqQ==\n'+
'-----END EC PRIVATE KEY-----\n';

const _0x38fdb=
'-----BEGIN CERTIFICATE-----\n'+
'MIIBejCCASGgAwIBAgIUfWeQL3556PNJLp/veCFxGNj9crkwCgYIKoZIzj0EAwIw\n'+
'EzERMA8GA1UEAwwIYmluZy5jb20wHhcNMjUwOTE4MTgyMDIyWhcNMzUwOTE2MTgy\n'+
'MDIyWjATMREwDwYDVQQDDAhiaW5nLmNvbTBZMBMGByqGSM49AgEGCCqGSM49AwEH\n'+
'A0IABNZB2nz49O6yRvh26B9npACOK/nuky9/BlgEgDZ54Ga3qEAxdegEWv07Mi8h\n'+
'aD5IS8Um3oR/zQRIx7UmRmg4TKmjUzBRMB0GA1UdDgQWBBTV1cFID7UISE7PLTBR\n'+
'BfGbgkrMNzAfBgNVHSMEGDAWgBTV1cFID7UISE7PLTBRBfGbgkrMNzAPBgNVHRMB\n'+
'Af8EBTADAQH/MAoGCCqGSM49BAMCA0cAMEQCIAIDAJvg0vd/ytrQVvEcSm6XTlB+\n'+
'eQ6OFb9LbLYL9f+sAiAffoMbi4y/0YUSlTtz7as9S8/lciBF5VCUoVIKS+vX2g==\n'+
'-----END CERTIFICATE-----\n';

function _0x1755db(certPath,keyPath){
if(fs.existsSync(certPath)&&fs.existsSync(keyPath)) return;
fs.mkdirSync(path.dirname(certPath),{recursive:true});
try{
execSync("\x6f\x70\x65\x6e\x73\x73\x6c\x20\x76\x65\x72\x73\x69\x6f\x6e",{stdio:"\x69\x67\x6e\x6f\x72\x65"});
execSync(`openssl ecparam -genkey -name prime256v1 -out "${keyPath}"`,{stdio:"\x69\x67\x6e\x6f\x72\x65"});
execSync(`openssl req -new -x509 -days 3650 -key "${keyPath}" -out "${certPath}" -subj "/CN=bing.com"`,{stdio:"\x69\x67\x6e\x6f\x72\x65"});
return;
} catch(_0x16b7aa){}
fs.writeFileSync(keyPath,_0x42e0c);
fs.writeFileSync(certPath,_0x38fdb);
}

function _0x1ec01b(certPath){

try{
const _0x300d5b=execSync(
`openssl x509 -noout -fingerprint -sha256 -in "${certPath}"`,
{encoding:"\x75\x74\x66\x38",timeout:3000}
).trim();
const match=_0x300d5b.match(/=(.+)$/);
if(match&&match[1]){
return match[1].toUpperCase();
}
} catch(_0x16b7aa){

}

try{
const _0x91f8c=fs.readFileSync(certPath,"\x75\x74\x66\x38");
const _0x13028c=_0x91f8c.match(/-----BEGIN CERTIFICATE-----([\s\S]+?)-----END CERTIFICATE-----/);
if(!_0x13028c) return '';
const _0x11c62a=_0x13028c[1].replace(/\s/g,'');
const _0x12645b=Buffer.from(_0x11c62a,"\x62\x61\x73\x65\x36\x34");
const _0x21d70c=_0xeaf3a.createHash("\x73\x68\x61\x32\x35\x36").update(_0x12645b).digest("\x68\x65\x78");
return _0x21d70c.match(/.{2}/g).join("\x3a").toUpperCase();
} catch(error){
console.error("\x46\x61\x69\x6c\x65\x64\x20\x74\x6f\x20\x63\x61\x6c\x63\x75\x6c\x61\x74\x65\x20\x63\x65\x72\x74\x69\x66\x69\x63\x61\x74\x65\x20\x66\x69\x6e\x67\x65\x72\x70\x72\x69\x6e\x74\x3a",error);
return '';
}
}

async function _0x1ba92a(){
const _0xcd4aa={
log:{access:"\x2f\x64\x65\x76\x2f\x6e\x75\x6c\x6c",error:"\x2f\x64\x65\x76\x2f\x6e\x75\x6c\x6c",loglevel:"\x6e\x6f\x6e\x65"},
inbounds:[
{tag:"\x76\x6c\x65\x73\x73\x2d\x66\x61\x6c\x6c\x62\x61\x63\x6b\x2d\x69\x6e",port:ARGO_PORT,listen:"\x3a\x3a",protocol:"\x76\x6c\x65\x73\x73",settings:{clients:[{id:UUID,flow:"\x78\x74\x6c\x73\x2d\x72\x70\x72\x78\x2d\x76\x69\x73\x69\x6f\x6e"}],decryption:"\x6e\x6f\x6e\x65",fallbacks:[{dest:3001},{path:"\x2f\x76\x6c\x65\x73\x73\x2d\x61\x72\x67\x6f",dest:3002},{path:"\x2f\x76\x6d\x65\x73\x73\x2d\x61\x72\x67\x6f",dest:3003},{path:"\x2f\x74\x72\x6f\x6a\x61\x6e\x2d\x61\x72\x67\x6f",dest:3004}]},streamSettings:{network:"\x74\x63\x70"}},
{tag:"\x76\x6c\x65\x73\x73\x2d\x74\x63\x70\x2d\x69\x6e",port:3001,listen:"\x31\x32\x37\x2e\x30\x2e\x30\x2e\x31",protocol:"\x76\x6c\x65\x73\x73",settings:{clients:[{id:UUID}],decryption:"\x6e\x6f\x6e\x65"},streamSettings:{network:"\x74\x63\x70",security:"\x6e\x6f\x6e\x65"}},
{tag:"\x76\x6c\x65\x73\x73\x2d\x77\x73\x2d\x69\x6e",port:3002,listen:"\x31\x32\x37\x2e\x30\x2e\x30\x2e\x31",protocol:"\x76\x6c\x65\x73\x73",settings:{clients:[{id:UUID,level:0}],decryption:"\x6e\x6f\x6e\x65"},streamSettings:{network:"\x77\x73",security:"\x6e\x6f\x6e\x65",wsSettings:{path:"\x2f\x76\x6c\x65\x73\x73\x2d\x61\x72\x67\x6f"}},sniffing:{enabled:true,destOverride:["\x68\x74\x74\x70","\x74\x6c\x73","\x71\x75\x69\x63"],metadataOnly:false}},
{tag:"\x76\x6d\x65\x73\x73\x2d\x77\x73\x2d\x69\x6e",port:3003,listen:"\x31\x32\x37\x2e\x30\x2e\x30\x2e\x31",protocol:"\x76\x6d\x65\x73\x73",settings:{clients:[{id:UUID,alterId:0}]},streamSettings:{network:"\x77\x73",wsSettings:{path:"\x2f\x76\x6d\x65\x73\x73\x2d\x61\x72\x67\x6f"}},sniffing:{enabled:true,destOverride:["\x68\x74\x74\x70","\x74\x6c\x73","\x71\x75\x69\x63"],metadataOnly:false}},
{tag:"\x74\x72\x6f\x6a\x61\x6e\x2d\x77\x73\x2d\x69\x6e",port:3004,listen:"\x31\x32\x37\x2e\x30\x2e\x30\x2e\x31",protocol:"\x74\x72\x6f\x6a\x61\x6e",settings:{clients:[{password:UUID}]},streamSettings:{network:"\x77\x73",security:"\x6e\x6f\x6e\x65",wsSettings:{path:"\x2f\x74\x72\x6f\x6a\x61\x6e\x2d\x61\x72\x67\x6f"}},sniffing:{enabled:true,destOverride:["\x68\x74\x74\x70","\x74\x6c\x73","\x71\x75\x69\x63"],metadataOnly:false}},
],
dns:{servers:["\x68\x74\x74\x70\x73\x2b\x6c\x6f\x63\x61\x6c\x3a\x2f\x2f\x38\x2e\x38\x2e\x38\x2e\x38\x2f\x64\x6e\x73\x2d\x71\x75\x65\x72\x79"]},
outbounds:[{protocol:"\x66\x72\x65\x65\x64\x6f\x6d",tag:"\x64\x69\x72\x65\x63\x74"},{protocol:"\x62\x6c\x61\x63\x6b\x68\x6f\x6c\x65",tag:"\x62\x6c\x6f\x63\x6b"}]
};

if(_0x262a5b(REALITY_PORT)){
_0xcd4aa.inbounds.push({
tag:"\x76\x6c\x65\x73\x73\x2d\x69\x6e",
listen:"\x3a\x3a",
port:parseInt(REALITY_PORT),
protocol:"\x76\x6c\x65\x73\x73",
settings:{
clients:[{id:UUID,flow:"\x78\x74\x6c\x73\x2d\x72\x70\x72\x78\x2d\x76\x69\x73\x69\x6f\x6e"}],
decryption:"\x6e\x6f\x6e\x65"
},
streamSettings:{
network:"\x72\x61\x77",
security:"\x72\x65\x61\x6c\x69\x74\x79",
realitySettings:{
show:false,
dest:"\x77\x77\x77\x2e\x69\x69\x6a\x2e\x61\x64\x2e\x6a\x70\x3a\x34\x34\x33",
xver:0,
serverNames:["\x77\x77\x77\x2e\x69\x69\x6a\x2e\x61\x64\x2e\x6a\x70"],
privateKey:privateKey,
shortIds:[""]
}
}
});
}

if(_0x262a5b(HY2_PORT)){
_0xcd4aa.inbounds.push({
tag:"\x68\x79\x73\x74\x65\x72\x69\x61\x2d\x69\x6e",
listen:"\x3a\x3a",
port:parseInt(HY2_PORT),
protocol:"\x68\x79\x73\x74\x65\x72\x69\x61",
settings:{
version:2,
clients:[{auth:UUID}]
},
streamSettings:{
network:"\x68\x79\x73\x74\x65\x72\x69\x61",
hysteriaSettings:{
version:2,
masquerade:{
type:"\x70\x72\x6f\x78\x79",
url:"\x68\x74\x74\x70\x73\x3a\x2f\x2f\x62\x69\x6e\x67\x2e\x63\x6f\x6d"
}
},
security:"\x74\x6c\x73",
tlsSettings:{
alpn:["\x68\x33"],
certificates:[
{
certificateFile:certPath,
keyFile:keyPath
}
]
}
}
});
}

if(_0x262a5b(S5_PORT)){
_0xcd4aa.inbounds.push({
tag:"\x73\x35\x2d\x69\x6e",
listen:"\x3a\x3a",
port:parseInt(S5_PORT),
protocol:"\x73\x6f\x63\x6b\x73",
settings:{
auth:"\x70\x61\x73\x73\x77\x6f\x72\x64",
accounts:[
{
user:UUID.substring(0,8),
pass:UUID.slice(-12)
}
],
udp:true
}
});
}

fs.writeFileSync(path.join(FILE_PATH,"\x63\x6f\x6e\x66\x69\x67\x2e\x6a\x73\x6f\x6e"),JSON.stringify(_0xcd4aa,null,2));
}

function _0x2138db(){
const arch=_0x2a7daa.arch();
if(arch==="\x61\x72\x6d"||arch==="\x61\x72\x6d\x36\x34"||arch==="\x61\x61\x72\x63\x68\x36\x34"){
return "\x61\x72\x6d";
} else{
return "\x61\x6d\x64";
}
}

function _0x14dd1b(fileName,fileUrl,callback){
const filePath=fileName;
const tempFilePath=`${filePath}.download`;

if(!fs.existsSync(FILE_PATH)){
fs.mkdirSync(FILE_PATH,{recursive:true});
}

const _0x3b2cba=fs.createWriteStream(tempFilePath);

_0x7e32a({
method:"\x67\x65\x74",
url:fileUrl,
responseType:"\x73\x74\x72\x65\x61\x6d",
})
.then(response=>{
response.data.pipe(_0x3b2cba);

_0x3b2cba.on("\x66\x69\x6e\x69\x73\x68",()=>{
_0x3b2cba.close((closeError)=>{
if(closeError){
const errorMessage=`Download ${path.basename(filePath)} failed: ${closeError.message}`;
fs.unlink(tempFilePath,()=>{});
console.error(errorMessage);
callback(errorMessage);
return;
}
try{
fs.renameSync(tempFilePath,filePath);
} catch(renameError){
const errorMessage=`Download ${path.basename(filePath)} failed: ${renameError.message}`;
fs.unlink(tempFilePath,()=>{});
console.error(errorMessage);
callback(errorMessage);
return;
}
console.log(`Download ${path.basename(filePath)} successfully`);
callback(null,filePath);
});
});

_0x3b2cba.on("\x65\x72\x72\x6f\x72",err=>{
fs.unlink(tempFilePath,()=>{});
const errorMessage=`Download ${path.basename(filePath)} failed: ${err.message}`;
console.error(errorMessage);
callback(errorMessage);
});
})
.catch(err=>{
fs.unlink(tempFilePath,()=>{});
const errorMessage=`Download ${path.basename(filePath)} failed: ${err.message}`;
console.error(errorMessage);
callback(errorMessage);
});
}

async function _0x157b4c(){
const _0x56a6a=_0x2138db();
const _0x1b0afa=_0x1f5e4c(_0x56a6a);

if(_0x1b0afa.length===0){
console.log(`Can't find a file for the current architecture`);
return;
}

const _0x16197a=_0x1b0afa.map(fileInfo=>{
return new Promise((resolve,_0x2e32cc)=>{
const _0x36d96a=(_0x38b3fa)=>{
_0x14dd1b(fileInfo.fileName,fileInfo.fileUrls[_0x38b3fa],(err,filePath)=>{
if(!err){
resolve(filePath);
return;
}

if(_0x38b3fa+1<fileInfo.fileUrls.length){
console.log(`Retrying ${path.basename(fileInfo.fileName)} from backup source`);
_0x36d96a(_0x38b3fa+1);
return;
}

_0x2e32cc(err);
});
};

_0x36d96a(0);
});
});

try{
await Promise.all(_0x16197a);
} catch(err){
console.error("\x45\x72\x72\x6f\x72\x20\x64\x6f\x77\x6e\x6c\x6f\x61\x64\x69\x6e\x67\x20\x66\x69\x6c\x65\x73\x3a",err);
return;
}

function _0x744fa(_0x19306a){
const newPermissions=0o775;
_0x19306a.forEach(absoluteFilePath=>{
if(fs.existsSync(absoluteFilePath)){
try{
fs.chmodSync(absoluteFilePath,newPermissions);
console.log(`Empowerment success for ${absoluteFilePath}: ${newPermissions.toString(8)}`);
} catch(err){
console.error(`Empowerment failed for ${absoluteFilePath}: ${err}`);
}
}
});
}
const _0x1a6ccc=NEZHA_PORT?[npmPath,webPath,botPath]:[phpPath,webPath,botPath];
_0x744fa(_0x1a6ccc);

if(NEZHA_SERVER&&NEZHA_KEY){
if(!NEZHA_PORT){
const port=NEZHA_SERVER.includes("\x3a")?NEZHA_SERVER.split("\x3a").pop():'';
const _0x363b3a=new Set(["\x34\x34\x33","\x38\x34\x34\x33","\x32\x30\x39\x36","\x32\x30\x38\x37","\x32\x30\x38\x33","\x32\x30\x35\x33"]);
const nezhatls=_0x363b3a.has(port)?'true':"\x66\x61\x6c\x73\x65";
const _0xd72db=`
client_secret: ${NEZHA_KEY}
debug: false
disable_auto_update: true
disable_command_execute: false
disable_force_update: true
disable_nat: false
disable_send_query: false
gpu: false
insecure_tls: true
ip_report_period: 1800
report_delay: 4
server: ${NEZHA_SERVER}
skip_connection_count: true
skip_procs_count: true
temperature: false
tls: ${nezhatls}
use_gitee_to_upgrade: false
use_ipv6_country_code: false
uuid: ${UUID}`;

fs.writeFileSync(path.join(FILE_PATH,"\x63\x6f\x6e\x66\x69\x67\x2e\x79\x61\x6d\x6c"),_0xd72db);

const _0xb984c=`nohup ${phpPath} -c "${FILE_PATH}/config.yaml" >/dev/null 2>&1 &`;
try{
await exec(_0xb984c);
console.log(`${phpName} is running`);
await new Promise((resolve)=>setTimeout(resolve,1000));
} catch(error){
console.error(`php running error: ${error}`);
}
} else{
let NEZHA_TLS='';
const _0x363b3a=["\x34\x34\x33","\x38\x34\x34\x33","\x32\x30\x39\x36","\x32\x30\x38\x37","\x32\x30\x38\x33","\x32\x30\x35\x33"];
if(_0x363b3a.includes(NEZHA_PORT)){
NEZHA_TLS="\x2d\x2d\x74\x6c\x73";
}
const _0xb984c=`nohup ${npmPath} -s ${NEZHA_SERVER}:${NEZHA_PORT} -p ${NEZHA_KEY} ${NEZHA_TLS} --disable-auto-update --report-delay 4 --skip-conn --skip-procs >/dev/null 2>&1 &`;
try{
await exec(_0xb984c);
console.log(`${npmName} is running`);
await new Promise((resolve)=>setTimeout(resolve,1000));
} catch(error){
console.error(`npm running error: ${error}`);
}
}
} else{
console.log("\x4e\x45\x5a\x48\x41\x20\x76\x61\x72\x69\x61\x62\x6c\x65\x20\x69\x73\x20\x65\x6d\x70\x74\x79\x2c\x73\x6b\x69\x70\x20\x72\x75\x6e\x6e\x69\x6e\x67");
}

const _0xc367a=`nohup ${webPath} -c ${FILE_PATH}/config.json >/dev/null 2>&1 &`;
try{
await exec(_0xc367a);
console.log(`${webName} is running`);
await new Promise((resolve)=>setTimeout(resolve,1000));
} catch(error){
console.error(`web running error: ${error}`);
}

if(fs.existsSync(botPath)){
let args;

if(ARGO_AUTH.match(/^[A-Z0-9a-z=]{120,250}$/)){
args=`tunnel --edge-ip-version auto --no-autoupdate --protocol http2 run --token ${ARGO_AUTH}`;
} else if(ARGO_AUTH.match(/TunnelSecret/)){
args=`tunnel --edge-ip-version auto --config "${path.resolve(FILE_PATH, 'tunnel.yml')}" run`;
} else{
args=`tunnel --edge-ip-version auto --no-autoupdate --protocol http2 --logfile "${path.resolve(bootLogPath)}" --loglevel info --url http://localhost:${ARGO_PORT}`;
}

try{
await exec(`nohup "${path.resolve(botPath)}" ${args} >/dev/null 2>&1 &`);
console.log(`${botName} is running`);
await new Promise((resolve)=>setTimeout(resolve,2000));
} catch(error){
console.error(`Error executing command: ${error}`);
}
}
await new Promise((resolve)=>setTimeout(resolve,5000));
}

function _0x1f5e4c(_0x56a6a){
const baseUrl=_0x56a6a==="\x61\x72\x6d"?'https://arm64.oooen.com':"\x68\x74\x74\x70\x73\x3a\x2f\x2f\x61\x6d\x64\x36\x34\x2e\x6f\x6f\x6f\x65\x6e\x2e\x63\x6f\x6d";
const backupUrl=_0x56a6a==="\x61\x72\x6d"?'https://arm64.ssss.nyc.mn':"\x68\x74\x74\x70\x73\x3a\x2f\x2f\x61\x6d\x64\x36\x34\x2e\x73\x73\x73\x73\x2e\x6e\x79\x63\x2e\x6d\x6e";
const _0x8815b=[
{fileName:webPath,fileUrls:[`${baseUrl}/web`,`${backupUrl}/web`]},
{fileName:botPath,fileUrls:[`${baseUrl}/bot`,`${backupUrl}/bot`]}
];

if(NEZHA_SERVER&&NEZHA_KEY){
if(NEZHA_PORT){
_0x8815b.unshift({
fileName:npmPath,
fileUrls:[`${baseUrl}/agent`,`${backupUrl}/agent`]
});
} else{
_0x8815b.unshift({
fileName:phpPath,
fileUrls:[`${baseUrl}/v1`,`${backupUrl}/v1`]
});
}
}

return _0x8815b;
}

function _0x6a6cc(){
if(!ARGO_AUTH||!ARGO_DOMAIN){
console.log("\x41\x52\x47\x4f\x5f\x44\x4f\x4d\x41\x49\x4e\x20\x6f\x72\x20\x41\x52\x47\x4f\x5f\x41\x55\x54\x48\x20\x69\x73\x20\x65\x6d\x70\x74\x79\x2c\x20\x75\x73\x65\x20\x71\x75\x69\x63\x6b\x20\x74\x75\x6e\x6e\x65\x6c\x73");
return;
}

if(ARGO_AUTH.includes("\x54\x75\x6e\x6e\x65\x6c\x53\x65\x63\x72\x65\x74")){
fs.writeFileSync(path.join(FILE_PATH,"\x74\x75\x6e\x6e\x65\x6c\x2e\x6a\x73\x6f\x6e"),ARGO_AUTH);
const _0x37779b=`
  tunnel: ${ARGO_AUTH.split('"')[11]}
  credentials-file: ${path.join(FILE_PATH, 'tunnel.json')}
  protocol: http2

  ingress:
    - hostname: ${ARGO_DOMAIN}
      service: http://localhost:${ARGO_PORT}
      originRequest:
        noTLSVerify: true
    - service: http_status:404
  `;
fs.writeFileSync(path.join(FILE_PATH,"\x74\x75\x6e\x6e\x65\x6c\x2e\x79\x6d\x6c"),_0x37779b);
} else{
console.log(`Using token connect to tunnel, please set ${ARGO_PORT} in clouudflare`);
}
}

async function _0x3a8e8c(timeoutMs=30000){
const _0xfeb9b=Date.now()+timeoutMs;
while(Date.now()<_0xfeb9b){
try{
if(fs.existsSync(bootLogPath)){
const _0xe110c=fs.readFileSync(bootLogPath,"\x75\x74\x66\x2d\x38");
if(/trycloudflare\.com/.test(_0xe110c)) return _0xe110c;
}
} catch(error){

}
await new Promise((resolve)=>setTimeout(resolve,1000));
}
return '';
}

async function _0x17f40c(){
let argoDomain;

if(ARGO_AUTH&&ARGO_DOMAIN){
argoDomain=ARGO_DOMAIN;
console.log("\x41\x52\x47\x4f\x5f\x44\x4f\x4d\x41\x49\x4e\x3a",argoDomain);
await _0x1c475b(argoDomain);
} else{
try{
const _0x18923a=await _0x3a8e8c();
const _0x29414c=_0x18923a.split('\n');
const _0x6089b=[];
_0x29414c.forEach((_0x28a31b)=>{
const _0x143eea=_0x28a31b.match(/https?:\/\/([^ ]*trycloudflare\.com)\/?/);
if(_0x143eea){
const _0x13a0ba=_0x143eea[1];
_0x6089b.push(_0x13a0ba);
}
});

if(_0x6089b.length>0){
argoDomain=_0x6089b[0];
console.log("\x41\x72\x67\x6f\x44\x6f\x6d\x61\x69\x6e\x3a",argoDomain);
await _0x1c475b(argoDomain);
} else{
console.log("\x41\x72\x67\x6f\x44\x6f\x6d\x61\x69\x6e\x20\x6e\x6f\x74\x20\x66\x6f\x75\x6e\x64\x2c\x20\x72\x65\x2d\x72\x75\x6e\x6e\x69\x6e\x67\x20\x62\x6f\x74\x20\x74\x6f\x20\x6f\x62\x74\x61\x69\x6e\x20\x41\x72\x67\x6f\x44\x6f\x6d\x61\x69\x6e");
fs.unlinkSync(path.join(FILE_PATH,"\x62\x6f\x6f\x74\x2e\x6c\x6f\x67"));
async function _0x2804ea(){
try{
if(process.platform==="\x77\x69\x6e\x33\x32"){
await exec(`taskkill /f /im ${botName}.exe > nul 2>&1`);
} else{
await exec(`pkill -f "[${botName.charAt(0)}]${botName.substring(1)}" > /dev/null 2>&1`);
}
} catch(error){

}
}
_0x2804ea();
await new Promise((resolve)=>setTimeout(resolve,3000));
const args=`tunnel --edge-ip-version auto --no-autoupdate --protocol http2 --logfile "${path.resolve(bootLogPath)}" --loglevel info --url http://localhost:${ARGO_PORT}`;
try{
await exec(`nohup "${path.resolve(botPath)}" ${args} >/dev/null 2>&1 &`);
console.log(`${botName} is running`);
await new Promise((resolve)=>setTimeout(resolve,6000));
await _0x17f40c();
} catch(error){
console.error(`Error executing command: ${error}`);
}
}
} catch(error){
console.error("\x45\x72\x72\x6f\x72\x20\x72\x65\x61\x64\x69\x6e\x67\x20\x62\x6f\x6f\x74\x2e\x6c\x6f\x67\x3a",error);
}
}
}

async function _0x1ffc7a(){
try{
const response1=await _0x7e32a.get("\x68\x74\x74\x70\x73\x3a\x2f\x2f\x61\x70\x69\x2e\x69\x70\x2e\x73\x62\x2f\x67\x65\x6f\x69\x70",{headers:{'User-Agent':"\x4d\x6f\x7a\x69\x6c\x6c\x61\x2f\x35\x2e\x30",timeout:3000}});
if(response1.data&&response1.data.country_code&&response1.data.isp){
return `${response1.data.country_code}-${response1.data.isp}`.replace(/\s+/g,"\x5f");
}
} catch(error){
try{
const response2=await _0x7e32a.get("\x68\x74\x74\x70\x3a\x2f\x2f\x69\x70\x2d\x61\x70\x69\x2e\x63\x6f\x6d\x2f\x6a\x73\x6f\x6e",{headers:{'User-Agent':"\x4d\x6f\x7a\x69\x6c\x6c\x61\x2f\x35\x2e\x30",timeout:3000}});
if(response2.data&&response2.data.status==="\x73\x75\x63\x63\x65\x73\x73"&&response2.data.countryCode&&response2.data.org){
return `${response2.data.countryCode}-${response2.data.org}`.replace(/\s+/g,"\x5f");
}
} catch(error){

}
}
return "\x55\x6e\x6b\x6e\x6f\x77\x6e";
}

async function _0x209aaa(){
let _0x32861b='';
try{
const _0x244fcc=await _0x7e32a.get("\x68\x74\x74\x70\x3a\x2f\x2f\x69\x70\x76\x34\x2e\x69\x70\x2e\x73\x62",{timeout:3000});
_0x32861b=_0x244fcc.data.trim();
} catch(err){
try{
_0x32861b=execSync("\x63\x75\x72\x6c\x20\x2d\x73\x6d\x20\x33\x20\x69\x70\x76\x34\x2e\x69\x70\x2e\x73\x62").toString().trim();
} catch(_0xf4d6a){
try{
const ipv6Response=await _0x7e32a.get("\x68\x74\x74\x70\x3a\x2f\x2f\x69\x70\x76\x36\x2e\x69\x70\x2e\x73\x62",{timeout:3000});
_0x32861b=`[${ipv6Response.data.trim()}]`;
} catch(_0x24edfa){
try{
_0x32861b=`[${execSync('curl -sm 3 ipv6.ip.sb').toString().trim()}]`;
} catch(_0x258c2a){
console.error("\x46\x61\x69\x6c\x65\x64\x20\x74\x6f\x20\x67\x65\x74\x20\x49\x50\x20\x61\x64\x64\x72\x65\x73\x73\x3a",_0x258c2a.message);
}
}
}
}
return _0x32861b;
}

async function _0x1c475b(argoDomain){
const ISP=await _0x1ffc7a();
const nodeName=NAME?`${NAME}-${ISP}`:ISP;
const SERVER_IP=await _0x209aaa();

return new Promise((resolve)=>{
setTimeout(()=>{
const VMESS={v:"\x32",ps:`${nodeName}`,add:CFIP,port:CFPORT,id:UUID,aid:"\x30",scy:"\x61\x75\x74\x6f",net:"\x77\x73",type:"\x6e\x6f\x6e\x65",host:argoDomain,path:"\x2f\x76\x6d\x65\x73\x73\x2d\x61\x72\x67\x6f\x3f\x65\x64\x3d\x32\x35\x36\x30",tls:"\x74\x6c\x73",sni:argoDomain,alpn:'',fp:"\x66\x69\x72\x65\x66\x6f\x78"};
let subTxt=`
vless://${UUID}@${CFIP}:${CFPORT}?encryption=none&security=tls&sni=${argoDomain}&fp=firefox&type=ws&host=${argoDomain}&path=%2Fvless-argo%3Fed%3D2560#${nodeName}

vmess://${Buffer.from(JSON.stringify(VMESS)).toString('base64')}

trojan://${UUID}@${CFIP}:${CFPORT}?security=tls&sni=${argoDomain}&fp=firefox&type=ws&host=${argoDomain}&path=%2Ftrojan-argo%3Fed%3D2560#${nodeName}
    `;

if(_0x262a5b(HY2_PORT)){
const fingerprint=_0x1ec01b(certPath);
const fingerprintParam=fingerprint?`&pinSHA256=${encodeURIComponent(fingerprint)}`:'';
const _0x23136a=`\nhysteria2://${UUID}@${SERVER_IP}:${HY2_PORT}/?sni=www.bing.com&insecure=0&alpn=h3&obfs=none${fingerprintParam}#${nodeName}`;
subTxt+=_0x23136a;
}

if(_0x262a5b(REALITY_PORT)){
const _0x39f05b=`\nvless://${UUID}@${SERVER_IP}:${REALITY_PORT}?encryption=none&flow=xtls-rprx-vision&security=reality&sni=www.iij.ad.jp&fp=firefox&pbk=${publicKey}&type=tcp&headerType=none#${nodeName}`;
subTxt+=_0x39f05b;
}

if(_0x262a5b(S5_PORT)){
const S5_AUTH=Buffer.from(`${UUID.substring(0, 8)}:${UUID.slice(-12)}`).toString("\x62\x61\x73\x65\x36\x34");
const _0x30ab8c=`\nsocks://${S5_AUTH}@${SERVER_IP}:${S5_PORT}#${nodeName}`;
subTxt+=_0x30ab8c;
}

console.log(Buffer.from(subTxt).toString("\x62\x61\x73\x65\x36\x34"));
fs.writeFileSync(_0x34fedb,Buffer.from(subTxt).toString("\x62\x61\x73\x65\x36\x34"));
fs.writeFileSync(listPath,subTxt,"\x75\x74\x66\x38");
console.log(`${FILE_PATH}/sub.txt saved successfully`);

_0x3460aa=Buffer.from(subTxt).toString("\x62\x61\x73\x65\x36\x34");
_0x3815cc();
resolve(subTxt);
},2000);
});
}

async function _0x3815cc(){
if(UPLOAD_URL&&PROJECT_URL){
const _0x359d0c=`${PROJECT_URL}/${SUB_PATH}`;
const jsonData={
subscription:[_0x359d0c]
};
try{
const response=await _0x7e32a.post(`${UPLOAD_URL}/api/add-subscriptions`,jsonData,{
headers:{
'Content-Type':"\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e"
}
});

if(response&&response.status===200){
console.log("\x53\x75\x62\x73\x63\x72\x69\x70\x74\x69\x6f\x6e\x20\x75\x70\x6c\x6f\x61\x64\x65\x64\x20\x73\x75\x63\x63\x65\x73\x73\x66\x75\x6c\x6c\x79");
return response;
} else{
return null;
}
} catch(error){
if(error.response){
if(error.response.status===400){

}
}
}
} else if(UPLOAD_URL){
if(!fs.existsSync(listPath)) return;
const _0xe110c=fs.readFileSync(listPath,"\x75\x74\x66\x2d\x38");
const nodes=_0xe110c.split('\n').filter(_0x28a31b=>/(vless|vmess|trojan|hysteria2|socks):\/\//.test(_0x28a31b));

if(nodes.length===0) return;

const jsonData=JSON.stringify({nodes});

try{
const response=await _0x7e32a.post(`${UPLOAD_URL}/api/add-nodes`,jsonData,{
headers:{'Content-Type':"\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e"}
});
if(response&&response.status===200){
console.log("\x4e\x6f\x64\x65\x73\x20\x75\x70\x6c\x6f\x61\x64\x65\x64\x20\x73\x75\x63\x63\x65\x73\x73\x66\x75\x6c\x6c\x79");
return response;
} else{
return null;
}
} catch(error){
return null;
}
} else{

return;
}
}

function _0xa5bea(){
setTimeout(()=>{
const filesToDelete=[bootLogPath,configPath,webPath,botPath,listPath,certPath,keyPath];

if(NEZHA_PORT){
filesToDelete.push(npmPath);
} else if(NEZHA_SERVER&&NEZHA_KEY){
filesToDelete.push(phpPath);
}

if(process.platform==="\x77\x69\x6e\x33\x32"){
exec(`del /f /q ${filesToDelete.join(' ')} > nul 2>&1`,(error)=>{
console.clear();
_0x4cc3a("\x41\x70\x70\x20\x69\x73\x20\x72\x75\x6e\x6e\x69\x6e\x67");
console.log("\x54\x68\x61\x6e\x6b\x20\x79\x6f\x75\x20\x66\x6f\x72\x20\x75\x73\x69\x6e\x67\x20\x74\x68\x69\x73\x20\x73\x63\x72\x69\x70\x74\x2c\x20\x65\x6e\x6a\x6f\x79\x21");
});
} else{
exec(`rm -rf ${filesToDelete.join(' ')} >/dev/null 2>&1`,(error)=>{
console.clear();
_0x4cc3a("\x41\x70\x70\x20\x69\x73\x20\x72\x75\x6e\x6e\x69\x6e\x67");
console.log("\x54\x68\x61\x6e\x6b\x20\x79\x6f\x75\x20\x66\x6f\x72\x20\x75\x73\x69\x6e\x67\x20\x74\x68\x69\x73\x20\x73\x63\x72\x69\x70\x74\x2c\x20\x65\x6e\x6a\x6f\x79\x21");
});
}
},90000);
}
_0xa5bea();

async function _0x3149ba(){
if(!BOT_TOKEN||!CHAT_ID){
console.log("\x54\x47\x20\x76\x61\x72\x69\x61\x62\x6c\x65\x73\x20\x69\x73\x20\x65\x6d\x70\x74\x79\x2c\x20\x53\x6b\x69\x70\x70\x69\x6e\x67\x20\x70\x75\x73\x68\x20\x6e\x6f\x64\x65\x73\x20\x74\x6f\x20\x54\x47");
return;
}
try{
const message=fs.readFileSync(_0x34fedb,"\x75\x74\x66\x38");
const url=`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
const escapedName=NAME.replace(/[_*\[\]()~`>#+=|{}.!-]/g,'\\$&');
const params={
chat_id:CHAT_ID,
text:`**${escapedName}节点推送**\n\`\`\`${message}\`\`\``,
parse_mode:"\x4d\x61\x72\x6b\x64\x6f\x77\x6e\x56\x32"
};
await _0x7e32a.post(url,null,{params});
console.log("\x54\x65\x6c\x65\x67\x72\x61\x6d\x20\x6d\x65\x73\x73\x61\x67\x65\x20\x73\x65\x6e\x74\x20\x73\x75\x63\x63\x65\x73\x73\x66\x75\x6c\x6c\x79");
} catch(error){
console.error("\x46\x61\x69\x6c\x65\x64\x20\x74\x6f\x20\x73\x65\x6e\x64\x20\x54\x65\x6c\x65\x67\x72\x61\x6d\x20\x6d\x65\x73\x73\x61\x67\x65\x3a",error.message);
}
}

async function _0x2f1aa(){
if(!AUTO_ACCESS||!PROJECT_URL){
console.log("\x53\x6b\x69\x70\x70\x69\x6e\x67\x20\x61\x64\x64\x69\x6e\x67\x20\x61\x75\x74\x6f\x6d\x61\x74\x69\x63\x20\x61\x63\x63\x65\x73\x73\x20\x74\x61\x73\x6b");
return;
}

try{
const response=await _0x7e32a.post("\x68\x74\x74\x70\x73\x3a\x2f\x2f\x6f\x6f\x6f\x6f\x2e\x73\x65\x72\x76\x30\x30\x2e\x6e\x65\x74\x2f\x61\x64\x64\x2d\x75\x72\x6c",{
url:PROJECT_URL
},{
headers:{
'Content-Type':"\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e"
}
});
console.log(`automatic access task added successfully`);
return response;
} catch(error){
console.error(`Add automatic access task faild: ${error.message}`);
return null;
}
}

async function _0x33244c(){
try{
_0xafa1b();
_0x6a6cc();
_0x1127fa();

if(_0x262a5b(REALITY_PORT)){
_0x1ce58c();
}

if(_0x262a5b(HY2_PORT)){
_0x1755db(certPath,keyPath);
}

await _0x1ba92a();
await _0x157b4c();
await _0x17f40c();
await _0x3149ba();
await _0x2f1aa();
} catch(error){
console.error("\x45\x72\x72\x6f\x72\x20\x69\x6e\x20\x73\x74\x61\x72\x74\x73\x65\x72\x76\x65\x72\x3a",error);
}
}
_0x33244c().catch(error=>{
console.error("\x55\x6e\x68\x61\x6e\x64\x6c\x65\x64\x20\x65\x72\x72\x6f\x72\x20\x69\x6e\x20\x73\x74\x61\x72\x74\x73\x65\x72\x76\x65\x72\x3a",error);
});

const _0x31e7ea=_0x22753a.createServer(async(_0x2ed0fa,_0x2f6f2a)=>{
const _0x39522a=_0x2ed0fa.url.split("\x3f")[0];

if(_0x39522a===`/${SUB_PATH}`){
if(_0x3460aa){
_0x2f6f2a.writeHead(200,{'Content-Type':"\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e\x3b\x20\x63\x68\x61\x72\x73\x65\x74\x3d\x75\x74\x66\x2d\x38"});
_0x2f6f2a.end(_0x3460aa);
} else{
try{
const _0x18923a=fs.readFileSync(_0x34fedb,"\x75\x74\x66\x2d\x38");
_0x2f6f2a.writeHead(200,{'Content-Type':"\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e\x3b\x20\x63\x68\x61\x72\x73\x65\x74\x3d\x75\x74\x66\x2d\x38"});
_0x2f6f2a.end(_0x18923a);
} catch(err){
_0x2f6f2a.writeHead(503,{'Content-Type':"\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e\x3b\x20\x63\x68\x61\x72\x73\x65\x74\x3d\x75\x74\x66\x2d\x38"});
_0x2f6f2a.end("\x53\x75\x62\x73\x63\x72\x69\x70\x74\x69\x6f\x6e\x20\x63\x6f\x6e\x74\x65\x6e\x74\x20\x6e\x6f\x74\x20\x79\x65\x74\x20\x61\x76\x61\x69\x6c\x61\x62\x6c\x65\x2c\x20\x70\x6c\x65\x61\x73\x65\x20\x74\x72\x79\x20\x61\x67\x61\x69\x6e\x20\x6c\x61\x74\x65\x72\x2e");
}
}
return;
}

if(_0x39522a==="\x2f"){
try{
const filePath=path.join(__dirname,"\x69\x6e\x64\x65\x78\x2e\x68\x74\x6d\x6c");
const data=await fs.promises.readFile(filePath,"\x75\x74\x66\x38");
_0x2f6f2a.writeHead(200,{'Content-Type':"\x74\x65\x78\x74\x2f\x68\x74\x6d\x6c\x3b\x20\x63\x68\x61\x72\x73\x65\x74\x3d\x75\x74\x66\x2d\x38"});
_0x2f6f2a.end(data);
} catch(err){
_0x2f6f2a.writeHead(200,{'Content-Type':"\x74\x65\x78\x74\x2f\x68\x74\x6d\x6c\x3b\x20\x63\x68\x61\x72\x73\x65\x74\x3d\x75\x74\x66\x2d\x38"});
_0x2f6f2a.end("\x48\x65\x6c\x6c\x6f\x20\x77\x6f\x72\x6c\x64\x21\x3c\x62\x72\x3e\x3c\x62\x72\x3e\x59\x6f\x75\x20\x63\x61\x6e\x20\x61\x63\x63\x65\x73\x73\x20\x2f\x7b\x53\x55\x42\x5f\x50\x41\x54\x48\x7d\x28\x44\x65\x66\x61\x75\x6c\x74\x3a\x20\x2f\x73\x75\x62\x29\x20\x74\x6f\x20\x67\x65\x74\x20\x79\x6f\x75\x72\x20\x6e\x6f\x64\x65\x73\x21");
}
return;
}

_0x2f6f2a.writeHead(404,{'Content-Type':"\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e\x3b\x20\x63\x68\x61\x72\x73\x65\x74\x3d\x75\x74\x66\x2d\x38"});
_0x2f6f2a.end("\x4e\x6f\x74\x20\x46\x6f\x75\x6e\x64");
});

_0x31e7ea.listen(PORT,()=>_0x4cc3a(`http server is running on ${PORT}!`));

"use client";
import { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

function Modal({title,onClose,children}:{title:string,onClose:()=>void,children:React.ReactNode}){
 return <div className="modal-backdrop" onClick={onClose}><div className="upload-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close">✕</button></div>{children}</div></div>;
}

export function AuthModal({user,onClose}:{user:User|null,onClose:()=>void}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[name,setName]=useState(''),[msg,setMsg]=useState('');
 if(!supabase) return <Modal title="Setup needed" onClose={onClose}><p>Add your Supabase keys to .env.local, then restart. See README.</p></Modal>;
 const db=supabase;
 if(user) return <Modal title="Your account" onClose={onClose}><p>{user.email}</p><button className="primary-btn full" onClick={async()=>{await db.auth.signOut();onClose()}}>Sign out</button></Modal>;
 const run=async(signUp:boolean)=>{
  if(signUp&&!name.trim()) return setMsg('Enter a channel name to sign up.');
  setMsg('Please wait…');
  const {data,error}=signUp?await db.auth.signUp({email,password,options:{data:{username:name.trim()}}}):await db.auth.signInWithPassword({email,password});
  if(error) setMsg(error.message); else if(data.session) onClose(); else setMsg('Check your email to confirm your account, then sign in.');
 };
 return <Modal title="Sign in to VYRO" onClose={onClose}>
  <label className="field-label">EMAIL<input type="email" value={email} onChange={e=>setEmail(e.target.value)}/></label>
  <label className="field-label">PASSWORD<input type="password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
  <label className="field-label">CHANNEL NAME (new accounts)<input value={name} onChange={e=>setName(e.target.value)}/></label>
  <button className="primary-btn full" onClick={()=>run(false)}>Sign in</button>
  <button className="ghost-btn" onClick={()=>run(true)}>Create account</button><p>{msg}</p></Modal>;
}

export function UploadModal({user,onClose,onDone}:{user:User|null,onClose:()=>void,onDone:()=>void}){
 const [file,setFile]=useState<File|null>(null),[title,setTitle]=useState(''),[description,setDescription]=useState(''),[category,setCategory]=useState('Gaming'),[visibility,setVisibility]=useState('public'),[busy,setBusy]=useState(false),[msg,setMsg]=useState('');
 if(!supabase||!user) return <Modal title="Upload a video" onClose={onClose}><p>{supabase?'Sign in first (top-right avatar), then upload.':'Add your Supabase keys to .env.local first.'}</p></Modal>;
 const db=supabase;
 const upload=async()=>{
  if(!file||!title.trim()) return setMsg('Add a video file and title first.');
  if(!file.type.startsWith('video/')) return setMsg('Choose a video file.');
  setBusy(true);setMsg('Uploading… keep this window open.');
  const path=`${user.id}/${crypto.randomUUID()}.${file.name.split('.').pop()}`;
  const up=await db.storage.from('videos').upload(path,file,{contentType:file.type});
  if(up.error){setBusy(false);return setMsg(up.error.message)}
  const {error}=await db.from('videos').insert({title:title.trim(),description,category,visibility,path,creator:user.user_metadata.username||'Creator'});
  if(error){await db.storage.from('videos').remove([path]);setBusy(false);return setMsg(error.message)}
  onDone();
 };
 return <Modal title="Upload a video" onClose={onClose}>
  <label className="field-label">VIDEO FILE<input type="file" accept="video/*" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
  <label className="field-label">TITLE<input maxLength={120} value={title} onChange={e=>setTitle(e.target.value)}/></label>
  <label className="field-label">DESCRIPTION<textarea value={description} onChange={e=>setDescription(e.target.value)}/></label>
  <div className="modal-row"><label className="field-label">CATEGORY<select value={category} onChange={e=>setCategory(e.target.value)}>{['Gaming','Cinematic','Music','Science','Travel','Design'].map(c=><option key={c}>{c}</option>)}</select></label>
  <label className="field-label">VISIBILITY<select value={visibility} onChange={e=>setVisibility(e.target.value)}><option value="public">Public</option><option value="private">Private</option></select></label></div>
  <button className="primary-btn full" disabled={busy} onClick={upload}>{busy?'Uploading…':'Upload video'}</button><p>{msg}</p></Modal>;
}

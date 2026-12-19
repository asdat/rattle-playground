// A deliberately small interpreter. No eval, imports from user code or network calls.
export function check(source) {
  if (source.length > 3000) throw Error('Limit the program to 3,000 characters.')
  const tokens = source.replace(/\/\/[^\n]*/g,'').match(/->|>=|<=|==|[a-zA-Z_]\w*|\d+|[^\s]/gu) || []
  if (tokens.length > 160) throw Error('Use fewer than 160 tokens.')
  let pos = 0
  const peek = () => tokens[pos]
  function take(t) {
    if (peek() !== t) throw Error('Expected '+t+' at token '+(pos+1)+', found '+(peek() ?? 'end')+'.')
    pos++
  }
  function name() {
    if (!/^[A-Za-z_]\w*$/.test(peek() || '')) throw Error('Expected an identifier.')
    return tokens[pos++]
  }
  if(peek()==='#') for(const t of ['#','[','total',']']) take(t)
  if(peek()==='pub') take('pub')
  take('fn'); name(); take('(')
  const args = []
  let type
  for (;;) {
    const key = name()
    if (args.includes(key) || key==='result') throw Error('Choose a unique argument name other than result.')
    args.push(key); take(':')
    type ??= peek()
    if (!['u8','u16'].includes(type)) throw Error('Choose u8 or u16.')
    take(type)
    if(peek()!==',') break
    take(',')
  }
  if(args.length > (type==='u8'?2:1)) throw Error('Use one u16 or up to two u8 parameters.')
  const max = type==='u8'?255:65535
  take(')');take('->');take(type)
  function expression(mode, min=0) {
    let left
    if(peek()==='(') {
      take('('); left=expression(mode);take(')')
    } else if(/^\d+$/.test(peek() || '')) {
      const n=Number(tokens[pos++])
      if(n>max) throw Error('Literal exceeds '+type+'.')
      left=()=>n
    } else {
      const key=name()
      if(!args.includes(key) && !(mode==='post' && key==='result')) throw Error('Unknown name '+key+'.')
      left=env=>env[key]
    }
    for (;;) {
      const op=peek()
      const prec=['+','-'].includes(op)?1:['*','/','%'].includes(op)?2:0
      if(prec<=min) return left
      pos++
      const a=left, b=expression(mode,prec)
      left=env=>{
        const x=a(env), y=b(env)
        if((op==='/'||op==='%') && !y) throw Error('Division by zero')
        const v=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?Math.floor(x/y):x%y
        if(!Number.isSafeInteger(v)) throw Error('Expression exceeds the interpreter’s exact integer range')
        if(mode==='body' && (v<0 || v>max)) throw Error(type+' arithmetic out of range at '+x+' '+op+' '+y)
        return mode==='body'?v:Math.max(0,v)
      }
    }
  }
  function predicate(mode) {
    take('{')
    const a=expression(mode), op=tokens[pos++]
    if(!['≡','≤','<','>','≥'].includes(op)) throw Error('Use ≡, ≤, ≥, < or > in the contract.')
    const b=expression(mode)
    take('}')
    return env=>{
      const x=a(env),y=b(env)
      return op==='≡'?x===y:op==='≤'?x<=y:op==='≥'?x>=y:op==='<'?x<y:x>y
    }
  }
  let pre=()=>true
  if(peek()==='requires'){ take('requires');pre=predicate('pre') }
  take('ensures')
  const post=predicate('post')
  take('{'); const body=expression('body');take('}')
  if(peek()) throw Error('Unexpected token '+peek()+'.')
  const total=(max+1)**args.length
  let tested=0, skipped=0
  const bins=Array(64).fill(0)
  for(let i=0;i<total;i++) {
    const env=Object.create(null)
    env[args[0]]=args.length===2?Math.floor(i/256):i
    if(args.length===2) env[args[1]]=i%256
    try {
      if(!pre(env)){skipped++;continue}
      tested++
      env.result=body(env)
      if(!post(env)) throw Error('Postcondition failed')
      bins[Math.floor(i*64/total)]++
    } catch(e) {
      return {total,tested,skipped,bins,problem:e.message,witness:{...env},at:i}
    }
  }
  return {total,tested,skipped,bins,problem:tested?null:'No input satisfies the precondition'}
}

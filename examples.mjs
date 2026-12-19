export const examples = [
`#[total]
pub fn half(even: u8) -> u8
    requires { even % 2 ≡ 0 }
    ensures { result + result ≡ even }
{
    even / 2
}`,
`#[total]
pub fn refund(paid: u8, amount: u8) -> u8
    requires { amount ≤ paid }
    ensures { result + amount ≡ paid }
{
    paid - amount
}`,
`#[total]
pub fn dismantle(ore: u8) -> u8
    requires { ore ≤ 252 }
    ensures { result ≡ ore + 3 }
{
    ore + 2
}`,
`#[total]
pub fn award(coins: u16) -> u16
    ensures { coins < result }
{
    coins + 1
}`
]

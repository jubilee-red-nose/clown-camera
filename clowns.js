// 小丑名单：要加一位小丑，就复制一整段 { … }，改里面的字，贴在下面。
//   code   专属链接的英文代号，只用小写英文和数字，不要空格，不可重复
//   name   艺名，会出现在相片上
//   phone  WhatsApp 号码，照平常写就可以，例如 012-345 6789（外国号码写 +65 …）
//   social 社交账号，只是记录，不会印在相片上；没有就留空 ''
//   logo   logo 图片，放在 logos 文件夹，例如 'logos/momo.png'；没有就留空 ''，会用艺名代替
//   figure 全身造型图（透明底 PNG），会站在相片左下角；没有就不用写
// 这里的资料全世界都看得到，小丑同意了才放。
window.CLOWNS = [
  { code: 'demo', name: 'Clown Demo', phone: '016-323 4624', social: '@clowndemo', logo: '' },
  { code: 'kaka', name: 'KaKa Clown', phone: '017-233 3456', social: '@KaKa_Clown', logo: 'logos/kaka.png', figure: 'logos/kaka-mascot.png' },
  { code: 'uncle-sunday', name: 'Uncle Sunday', phone: '011-1058 9679', social: '', logo: 'logos/uncle-sunday.png', figure: 'logos/uncle-sunday-mascot.png' },
  { code: 'snowball', name: 'Snowball de Clown', phone: '016-951 8981', social: '', logo: '', figure: 'logos/snowball-mascot.png' },
  { code: 'allan', name: 'Allan & Friends', phone: '012-678 8433', social: '', logo: 'logos/allan.png', figure: 'logos/allan-mascot.png' },
  { code: 'uncle-button', name: 'Uncle Button', phone: '016-222 5610', social: '', logo: '', figure: 'logos/button-mascot.png' },
];

import { NaverMap } from './Map';

type ContactItem = { key: string; value: string; href?: string };
type ContactGroup = { title: string; items: ContactItem[] };

const CONTACT_GROUPS: ContactGroup[] = [
  {
    title: '주소',
    items: [
      { key: 'O', value: '서울 논현로2길 57 대진빌딩 203호' },
      { key: 'H', value: '강원 원주시 섭재삼보길 160-15' },
    ],
  },
  {
    title: '문의',
    items: [
      { key: 'T', value: '010-2338-6557', href: 'tel:010-2338-6557' },
      {
        key: 'E',
        value: 'architecturebody@gmail.com',
        href: 'mailto:architecturebody@gmail.com',
      },
    ],
  },
];

const Contact = () => {
  return (
    <section className="w-full px-[8.5%] pt-7 lg:px-[10%] lg:py-16">
      {/* 시안 1920px 기준: 지도 606 + 간격 70 + 정보 384 */}
      <div className="mx-auto grid w-full max-w-sm grid-cols-1 lg:max-w-265 lg:grid-cols-[minmax(0,606fr)_minmax(0,384fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(40px,3.65vw,70px)]">
        <h2 className="text-center text-base leading-6 font-semibold text-zinc-800 lg:col-start-2 lg:text-left lg:text-[clamp(26px,1.875vw,36px)] lg:leading-relaxed lg:font-medium lg:text-neutral-700">
          건축사사무소 몸
        </h2>

        <div className="mt-15 aspect-[326/189] w-full overflow-hidden bg-zinc-100 lg:col-start-1 lg:aspect-[606/449] lg:row-span-2 lg:row-start-1 lg:mt-0">
          <NaverMap lat={37.312674} lng={127.987631} className="size-full" />
        </div>

        <div className="mt-9 flex flex-col gap-8 lg:col-start-2 lg:row-start-2 lg:mt-[clamp(40px,3.2vw,62px)] lg:gap-10">
          {CONTACT_GROUPS.map(({ title, items }) => (
            <div key={title}>
              <h3 className="leading-1.6 text-body font-medium text-neutral-400">
                {title}
              </h3>
              <dl className="mt-2 flex flex-col lg:mt-1">
                {items.map(({ key, value, href }) => (
                  <div
                    key={key}
                    className="leading-1.6 text-body flex gap-[0.8em]"
                  >
                    <dt className="w-[1em] shrink-0 font-semibold text-zinc-800">
                      {key}
                    </dt>
                    <dd className="min-w-0 break-all text-zinc-600">
                      {href ? (
                        <a
                          href={href}
                          className="hover:text-zinc-800 hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;

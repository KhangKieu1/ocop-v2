'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

type ArticleKindKey = 'NEWS' | 'INTEGRATION' | 'STORY';

interface SubTopicOption {
  value: string;
  label: string;
  url: string;
  desc: string;
  extraNote?: {
    text: string;
    linkLabel: string;
    linkHref: string;
  };
}

interface MainKindSection {
  kind: ArticleKindKey;
  numberLabel: string;
  title: string;
  menuName: string;
  mainUrl: string;
  summary: string;
  topics: SubTopicOption[];
}

const ARTICLE_SECTIONS: Record<ArticleKindKey, MainKindSection> = {
  NEWS: {
    kind: 'NEWS',
    numberLabel: 'MỤC 1 TRÊN WEB',
    title: 'Tin tức & Sự kiện',
    menuName: 'Tin tức & Sự kiện',
    mainUrl: '/vi/tin-tuc-su-kien',
    summary:
      'Đăng bài vào mục "Tin tức & Sự kiện" trên thanh menu đầu trang web và khối "Tin tức & Sự kiện tiêu điểm" ở Trang chủ.',
    topics: [
      {
        value: 'GENERAL',
        label: '1. Tin tức chung',
        url: '/vi/tin-tuc-su-kien',
        desc: 'Tin hoạt động chung, hội nghị, sự kiện tổng hợp toàn chương trình OCOP.',
      },
      {
        value: 'POLICY',
        label: '2. Chính sách và cơ chế OCOP',
        url: '/vi/tin-tuc-su-kien/chinh-sach-va-co-che',
        desc: 'Bài viết phổ biến chính sách, hướng dẫn bộ tiêu chí, cơ chế hỗ trợ chủ thể.',
        extraNote: {
          text: 'Lưu ý: Nếu cần tải file PDF Quyết định / Nghị định có số hiệu vào bảng tra cứu văn bản pháp quy:',
          linkLabel: 'Bấm vào đây để sang mục Văn bản Chính sách & Pháp quy →',
          linkHref: '/admin/collections/legal-documents/create',
        },
      },
      {
        value: 'TRADE_PROMOTION',
        label: '3. Xúc tiến thương mại',
        url: '/vi/tin-tuc-su-kien/xuc-tien-thuong-mai',
        desc: 'Tin bài đưa tin về hội chợ, tuần lễ OCOP, kết nối cung cầu trong và ngoài nước.',
        extraNote: {
          text: 'Lưu ý: Nếu cần tạo Lịch sự kiện có ngày bắt đầu - kết thúc (Sắp diễn ra / Đang diễn ra):',
          linkLabel: 'Bấm vào đây để thêm Lịch Sự kiện & Hội chợ →',
          linkHref: '/admin/collections/events/create',
        },
      },
      {
        value: 'LOCAL_OCOP',
        label: '4. OCOP địa phương (34 Tỉnh/Thành)',
        url: '/vi/tin-tuc-su-kien/ocop-dia-phuong',
        desc: 'Tin chuyển động OCOP tại các tỉnh, thành phố (nhớ chọn thêm Tỉnh/Thành ở cột bên phải).',
      },
    ],
  },
  INTEGRATION: {
    kind: 'INTEGRATION',
    numberLabel: 'MỤC 2 TRÊN WEB',
    title: 'OCOP Hội nhập',
    menuName: 'OCOP Hội nhập',
    mainUrl: '/vi/ocop-hoi-nhap',
    summary:
      'Đăng bài vào mục "OCOP Hội nhập" trên thanh menu đầu trang web và khối "OCOP Vươn tầm Thế giới" ở Trang chủ.',
    topics: [
      {
        value: 'OVERVIEW',
        label: '1. Tổng quan hội nhập',
        url: '/vi/ocop-hoi-nhap',
        desc: 'Bài viết tổng quan chiến lược đưa sản phẩm OCOP Việt Nam vươn ra thế giới.',
      },
      {
        value: 'EXPORT_MARKET',
        label: '2. Xuất khẩu và thị trường quốc tế',
        url: '/vi/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te',
        desc: 'Thông tin thị trường xuất khẩu (EU, Hoa Kỳ, Nhật Bản, Trung Quốc, Halal... — có ô chọn thị trường ngay bên dưới).',
      },
      {
        value: 'STANDARDS',
        label: '3. Tiêu chuẩn và chứng nhận quốc tế',
        url: '/vi/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te',
        desc: 'Hướng dẫn tiêu chuẩn FDA, CE, JAS, GlobalG.A.P, Halal, hữu cơ quốc tế, truy xuất nguồn gốc.',
      },
      {
        value: 'DIGITAL',
        label: '4. Chuyển đổi số OCOP',
        url: '/vi/ocop-hoi-nhap/chuyen-doi-so-ocop',
        desc: 'Bài viết về thương mại điện tử xuyên biên giới, số hóa, livestream nông sản.',
      },
    ],
  },
  STORY: {
    kind: 'STORY',
    numberLabel: 'MỤC 4 TRÊN WEB',
    title: 'Câu chuyện OCOP',
    menuName: 'Câu chuyện OCOP',
    mainUrl: '/vi/cau-chuyen-ocop',
    summary:
      'Đăng bài vào mục "Câu chuyện OCOP" trên thanh menu đầu trang web và khối "Câu chuyện OCOP nổi bật" ở Trang chủ.',
    topics: [
      {
        value: 'CULTURE',
        label: '1. Văn hóa tinh hoa bản địa',
        url: '/vi/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia',
        desc: 'Bài viết tôn vinh giá trị văn hóa, lịch sử, bí quyết truyền thống của sản vật địa phương.',
      },
      {
        value: 'REPORTAGE',
        label: '2. Phóng sự đa phương tiện',
        url: '/vi/cau-chuyen-ocop/phong-su-da-phuong-tien',
        desc: 'Bài phóng sự ảnh chuyên sâu hoặc bài có gắn đường dẫn Video YouTube.',
      },
      {
        value: 'JOURNEY',
        label: '3. Hành trình chủ thể OCOP',
        url: '/vi/cau-chuyen-ocop/hanh-trinh-chu-the-ocop',
        desc: 'Câu chuyện khởi nghiệp, giữ nghề và nâng hạng sao của nghệ nhân, hợp tác xã.',
      },
    ],
  },
};

const TOPIC_TO_KIND: Record<string, ArticleKindKey> = {
  GENERAL: 'NEWS',
  POLICY: 'NEWS',
  TRADE_PROMOTION: 'NEWS',
  LOCAL_OCOP: 'NEWS',
  OVERVIEW: 'INTEGRATION',
  EXPORT_MARKET: 'INTEGRATION',
  STANDARDS: 'INTEGRATION',
  DIGITAL: 'INTEGRATION',
  CULTURE: 'STORY',
  REPORTAGE: 'STORY',
  JOURNEY: 'STORY',
};

const KNOWN_KINDS: ArticleKindKey[] = ['NEWS', 'INTEGRATION', 'STORY'];
const KNOWN_TOPICS: string[] = Object.keys(TOPIC_TO_KIND);

/**
 * Payload 3.x render <input type="radio" id="field-{path}-{optionValue}..." name="{path}">
 * mà không gắn thuộc tính HTML value="{optionValue}". Hàm này tìm chính xác input theo name + id.
 */
function findPayloadRadioInput(
  fieldName: 'kind' | 'topic',
  optionValue: string,
): HTMLInputElement | null {
  if (typeof document === 'undefined') return null;
  const idPrefix = `field-${fieldName}-${optionValue}`;
  const radios = Array.from(
    document.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${fieldName}"]`),
  );
  for (const radio of radios) {
    if (
      radio.id === idPrefix ||
      radio.id.startsWith(`${idPrefix}-`) ||
      radio.value === optionValue
    ) {
      return radio;
    }
  }
  return null;
}

function clickPayloadRadio(fieldName: 'kind' | 'topic', optionValue: string): boolean {
  const input = findPayloadRadioInput(fieldName, optionValue);
  if (!input) return false;
  if (!input.checked) {
    const label = input.closest('label');
    if (label) {
      label.click();
    } else {
      input.click();
    }
  }
  return true;
}

function extractOptionFromRadio(
  fieldName: 'kind' | 'topic',
  radio: HTMLInputElement,
  candidates: string[],
): string | null {
  if (radio.value && radio.value !== 'on' && candidates.includes(radio.value)) {
    return radio.value;
  }
  for (const code of candidates) {
    const prefix = `field-${fieldName}-${code}`;
    if (radio.id === prefix || radio.id.startsWith(`${prefix}-`)) {
      return code;
    }
  }
  return null;
}

function getCheckedArticleState(): { kind: ArticleKindKey; topic: string } | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const kindRadios = Array.from(
    document.querySelectorAll<HTMLInputElement>('input[type="radio"][name="kind"]'),
  );
  const topicRadios = Array.from(
    document.querySelectorAll<HTMLInputElement>('input[type="radio"][name="topic"]'),
  );

  if (kindRadios.length === 0 && topicRadios.length === 0) {
    return null;
  }

  let detectedKind: ArticleKindKey = 'NEWS';
  let detectedTopic = 'GENERAL';

  for (const r of kindRadios) {
    if (r.checked) {
      const parsed = extractOptionFromRadio('kind', r, KNOWN_KINDS);
      if (parsed === 'NEWS' || parsed === 'INTEGRATION' || parsed === 'STORY') {
        detectedKind = parsed;
      }
    }
  }

  for (const r of topicRadios) {
    if (r.checked) {
      const parsed = extractOptionFromRadio('topic', r, KNOWN_TOPICS);
      if (parsed) {
        detectedTopic = parsed;
      }
    }
  }

  return { kind: detectedKind, topic: detectedTopic };
}

const PRESET_STORAGE_KEY = 'ocop_pending_article_preset';

function savePendingPreset(preset?: string | null, topic?: string | null) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      PRESET_STORAGE_KEY,
      JSON.stringify({
        preset: preset || null,
        topic: topic || null,
        ts: Date.now(),
      }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function consumePendingPreset(): { preset: ArticleKindKey | null; topic: string | null } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(PRESET_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      preset?: ArticleKindKey | null;
      topic?: string | null;
      ts?: number;
    };
    // Valid within 20 seconds across autosave redirect (/articles/create?preset=... -> /articles/<id>)
    if (!parsed.ts || Date.now() - parsed.ts > 20000) {
      window.sessionStorage.removeItem(PRESET_STORAGE_KEY);
      return null;
    }
    window.sessionStorage.removeItem(PRESET_STORAGE_KEY);
    return {
      preset: parsed.preset || null,
      topic: parsed.topic || null,
    };
  } catch {
    return null;
  }
}

export const OcopArticlePlacementHelper: React.FC = () => {
  const searchParams = useSearchParams();
  const presetParam = searchParams?.get('preset') as ArticleKindKey | null;
  const topicParam = searchParams?.get('topic') || null;

  // Capture query params immediately on /create before Payload autosave redirects to /articles/<id>
  if (typeof window !== 'undefined' && (presetParam || topicParam)) {
    savePendingPreset(presetParam, topicParam);
  }

  const [selectedKind, setSelectedKind] = useState<ArticleKindKey>('NEWS');
  const [selectedTopic, setSelectedTopic] = useState<string>('GENERAL');
  const [presetMode, setPresetMode] = useState<ArticleKindKey | null>(null);
  const [showAllMainSections, setShowAllMainSections] = useState<boolean>(false);

  const syncWithDom = useCallback(() => {
    const current = getCheckedArticleState();
    if (!current) return;
    setSelectedKind(current.kind);
    setSelectedTopic(current.topic);
  }, []);

  const handleSelectKind = useCallback((newKind: ArticleKindKey, preferredTopic?: string) => {
    const validTopics = ARTICLE_SECTIONS[newKind].topics.map((t) => t.value);
    const nextTopic =
      preferredTopic && validTopics.includes(preferredTopic) ? preferredTopic : validTopics[0];

    setSelectedKind(newKind);
    setSelectedTopic(nextTopic);

    const applyClicks = () => {
      const okKind = clickPayloadRadio('kind', newKind);
      const okTopic = clickPayloadRadio('topic', nextTopic);
      return okKind && okTopic;
    };

    if (!applyClicks()) {
      setTimeout(applyClicks, 80);
      setTimeout(applyClicks, 220);
    } else {
      setTimeout(() => {
        clickPayloadRadio('topic', nextTopic);
      }, 40);
    }
  }, []);

  const handleSelectTopic = useCallback((topicValue: string) => {
    const matchingKind = TOPIC_TO_KIND[topicValue] || 'NEWS';
    setSelectedKind(matchingKind);
    setSelectedTopic(topicValue);

    clickPayloadRadio('kind', matchingKind);
    setTimeout(() => {
      clickPayloadRadio('topic', topicValue);
    }, 30);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      let effectivePreset = presetParam;
      let effectiveTopic = topicParam;

      if (!effectivePreset && !effectiveTopic) {
        const pending = consumePendingPreset();
        if (pending) {
          effectivePreset = pending.preset;
          effectiveTopic = pending.topic;
        }
      } else {
        // Consume only after leaving /create; if we stayed on /create, clear stale copy after applying
        setTimeout(() => {
          if (
            typeof window !== 'undefined' &&
            !window.location.pathname.endsWith('/create')
          ) {
            consumePendingPreset();
          }
        }, 1500);
      }

      if (effectivePreset && effectivePreset in ARTICLE_SECTIONS) {
        setPresetMode(effectivePreset);
        setShowAllMainSections(false);
        handleSelectKind(effectivePreset, effectiveTopic || undefined);
      } else if (effectiveTopic && effectiveTopic in TOPIC_TO_KIND) {
        const inferredKind = TOPIC_TO_KIND[effectiveTopic];
        setPresetMode(inferredKind);
        setShowAllMainSections(false);
        handleSelectKind(inferredKind, effectiveTopic);
      } else {
        const current = getCheckedArticleState();
        if (current) {
          const expectedKindForTopic = TOPIC_TO_KIND[current.topic];
          const resolvedKind =
            expectedKindForTopic && expectedKindForTopic !== current.kind
              ? expectedKindForTopic
              : current.kind;
          if (resolvedKind !== current.kind) {
            clickPayloadRadio('kind', resolvedKind);
          }
          setSelectedKind(resolvedKind);
          setSelectedTopic(current.topic);
          setPresetMode(resolvedKind);
          setShowAllMainSections(false);
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [presetParam, topicParam, handleSelectKind]);

  useEffect(() => {
    const onDomChange = (evt: Event) => {
      const target = evt.target as HTMLInputElement | null;
      if (target && target.type === 'radio' && (target.name === 'kind' || target.name === 'topic')) {
        setTimeout(syncWithDom, 25);
      }
    };
    document.addEventListener('change', onDomChange);
    return () => {
      document.removeEventListener('change', onDomChange);
    };
  }, [syncWithDom]);

  const activeSection = ARTICLE_SECTIONS[selectedKind] || ARTICLE_SECTIONS.NEWS;
  const activeTopicObj =
    activeSection.topics.find((t) => t.value === selectedTopic) || activeSection.topics[0];

  return (
    <div className="ocop-placement-box">
      {/* THANH XÁC NHẬN VỊ TRÍ ĐĂNG BÀI TRÊN WEBSITE */}
      <div className="ocop-placement-box__confirm">
        <div className="ocop-placement-box__confirm-left">
          <div className="ocop-placement-box__badge">
            ✓ VỊ TRÍ BÀI VIẾT SẼ HIỂN THỊ TRÊN WEBSITE
          </div>
          <div className="ocop-placement-box__breadcrumb">
            <span>Menu: {activeSection.menuName}</span>
            <span className="ocop-placement-box__arrow">➔</span>
            <strong className="ocop-placement-box__sub">{activeTopicObj.label}</strong>
          </div>
          <p className="ocop-placement-box__desc">{activeTopicObj.desc}</p>
        </div>
        <div className="ocop-placement-box__confirm-right">
          <a
            href={activeTopicObj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ocop-placement-box__preview-btn"
          >
            Xem trang này trên Web ({activeTopicObj.url}) ↗
          </a>
        </div>
      </div>

      {/* BƯỚC 1: CHỌN MỤC LỚN */}
      <div className="ocop-placement-box__step">
        <div className="ocop-placement-box__step-header">
          <span className="ocop-placement-box__step-num">BƯỚC 1</span>
          <span className="ocop-placement-box__step-title">
            Đang đăng bài vào mục lớn: <strong>{activeSection.title}</strong> (
            {activeSection.numberLabel})
          </span>
          {presetMode && !showAllMainSections ? (
            <button
              type="button"
              onClick={() => setShowAllMainSections(true)}
              className="ocop-placement-box__switch-btn"
            >
              Đổi sang mục lớn khác
            </button>
          ) : null}
        </div>

        {(!presetMode || showAllMainSections) && (
          <div className="ocop-placement-box__main-grid">
            {(['NEWS', 'INTEGRATION'] as ArticleKindKey[]).map((key) => {
              const sec = ARTICLE_SECTIONS[key];
              const isSelected = selectedKind === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectKind(key)}
                  className={`ocop-placement-box__main-card ${
                    isSelected ? 'ocop-placement-box__main-card--active' : ''
                  }`}
                >
                  <span className="ocop-placement-box__main-tag">{sec.numberLabel}</span>
                  <strong className="ocop-placement-box__main-name">{sec.title}</strong>
                  <span className="ocop-placement-box__main-count">
                    Gồm {sec.topics.length} mục con bên trong
                  </span>
                </button>
              );
            })}

            <a
              href="/admin/collections/products/create"
              className="ocop-placement-box__main-card"
              style={{ textDecoration: 'none' }}
            >
              <span className="ocop-placement-box__main-tag">MỤC 3 TRÊN MENU</span>
              <strong className="ocop-placement-box__main-name">Sản phẩm OCOP</strong>
              <span className="ocop-placement-box__main-count">
                Chuyển sang biểu mẫu Sản phẩm 3–5 sao ↗
              </span>
            </a>

            {(['STORY'] as ArticleKindKey[]).map((key) => {
              const sec = ARTICLE_SECTIONS[key];
              const isSelected = selectedKind === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectKind(key)}
                  className={`ocop-placement-box__main-card ${
                    isSelected ? 'ocop-placement-box__main-card--active' : ''
                  }`}
                >
                  <span className="ocop-placement-box__main-tag">{sec.numberLabel}</span>
                  <strong className="ocop-placement-box__main-name">{sec.title}</strong>
                  <span className="ocop-placement-box__main-count">
                    Gồm {sec.topics.length} mục con bên trong
                  </span>
                </button>
              );
            })}

            <a
              href="/admin/collections/destinations/create"
              className="ocop-placement-box__main-card"
              style={{ textDecoration: 'none' }}
            >
              <span className="ocop-placement-box__main-tag">MỤC 5 TRÊN MENU</span>
              <strong className="ocop-placement-box__main-name">Điểm đến du lịch</strong>
              <span className="ocop-placement-box__main-count">
                Chuyển sang biểu mẫu Điểm đến & Làng nghề ↗
              </span>
            </a>
          </div>
        )}
      </div>

      {/* BƯỚC 2: CHỌN 1 TRONG CÁC MỤC CON */}
      <div className="ocop-placement-box__step">
        <div className="ocop-placement-box__step-header">
          <span className="ocop-placement-box__step-num">BƯỚC 2</span>
          <span className="ocop-placement-box__step-title">
            Bấm chọn 1 trong {activeSection.topics.length} mục con của{' '}
            <strong>{activeSection.title}</strong>:
          </span>
        </div>

        <div className="ocop-placement-box__sub-grid">
          {activeSection.topics.map((item) => {
            const isSelected = activeTopicObj.value === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleSelectTopic(item.value)}
                className={`ocop-placement-box__sub-card ${
                  isSelected ? 'ocop-placement-box__sub-card--active' : ''
                }`}
              >
                <div className="ocop-placement-box__sub-card-top">
                  <span className="ocop-placement-box__radio-dot">{isSelected ? '●' : '○'}</span>
                  <strong className="ocop-placement-box__sub-name">{item.label}</strong>
                </div>
                <p className="ocop-placement-box__sub-desc">{item.desc}</p>
                <span className="ocop-placement-box__sub-url">Trang đích: {item.url}</span>
              </button>
            );
          })}
        </div>

        {activeTopicObj.extraNote && (
          <div className="ocop-placement-box__extra-note">
            <span>💡 {activeTopicObj.extraNote.text}</span>{' '}
            <Link href={activeTopicObj.extraNote.linkHref}>
              {activeTopicObj.extraNote.linkLabel}
            </Link>
          </div>
        )}
      </div>

      {/* NHẮC NHỞ BƯỚC 3 & BƯỚC 4 */}
      <div className="ocop-placement-box__footer-steps">
        <span>
          <strong>BƯỚC 3:</strong> Điền <em>Tiêu đề</em>, chọn <em>Ảnh đại diện</em>, nhập{' '}
          <em>Mô tả ngắn</em> và <em>Nội dung bài viết</em> ở ngay bên dưới.
        </span>
        <span>
          <strong>BƯỚC 4:</strong> Bấm nút màu xanh lá <strong>&ldquo;Publish changes&rdquo;</strong>{' '}
          ở góc trên bên phải màn hình để xuất bản lên Website.
        </span>
      </div>
    </div>
  );
};

function setNativeStarsInput(starValue: 3 | 4 | 5) {
  if (typeof document === 'undefined') return;
  const input =
    document.querySelector<HTMLInputElement>('input[name="stars"]') ||
    document.querySelector<HTMLInputElement>('#field-stars');
  if (!input) return;

  const nativeSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    'value',
  )?.set;
  if (nativeSetter) {
    nativeSetter.call(input, String(starValue));
  } else {
    input.value = String(starValue);
  }
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

export const OcopProductPlacementHelper: React.FC = () => {
  const [selectedStars, setSelectedStars] = useState<3 | 4 | 5>(4);

  useEffect(() => {
    const readStars = () => {
      const input =
        document.querySelector<HTMLInputElement>('input[name="stars"]') ||
        document.querySelector<HTMLInputElement>('#field-stars');
      if (!input) return;
      const num = Number(input.value);
      if (num === 3 || num === 4 || num === 5) {
        setSelectedStars(num);
      }
    };
    const timer = setTimeout(readStars, 80);
    const onInput = (e: Event) => {
      const target = e.target as HTMLInputElement | null;
      if (target && (target.name === 'stars' || target.id === 'field-stars')) {
        readStars();
      }
    };
    document.addEventListener('input', onInput);
    document.addEventListener('change', onInput);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('input', onInput);
      document.removeEventListener('change', onInput);
    };
  }, []);

  const handleChooseStars = (val: 3 | 4 | 5) => {
    setSelectedStars(val);
    setNativeStarsInput(val);
  };

  const starChoices: Array<{ value: 3 | 4 | 5; title: string; sub: string }> = [
    { value: 3, title: '★★★ 3 Sao OCOP', sub: 'Công nhận Cấp Tỉnh' },
    { value: 4, title: '★★★★ 4 Sao OCOP', sub: 'Công nhận Cấp Tỉnh' },
    { value: 5, title: '★★★★★ 5 Sao OCOP', sub: 'Công nhận Cấp Quốc gia' },
  ];

  return (
    <div className="ocop-placement-box">
      <div className="ocop-placement-box__confirm">
        <div className="ocop-placement-box__confirm-left">
          <div className="ocop-placement-box__badge">✓ MỤC 3 TRÊN WEB: SẢN PHẨM OCOP</div>
          <div className="ocop-placement-box__breadcrumb">
            <span>Menu: Sản phẩm OCOP</span>
            <span className="ocop-placement-box__arrow">➔</span>
            <strong className="ocop-placement-box__sub">
              Hiển thị tại trang Sản phẩm OCOP &amp; Sản phẩm theo Sao (3 - 4 - 5 Sao)
            </strong>
          </div>
          <p className="ocop-placement-box__desc">
            Chọn Hạng sao bên dưới, chọn 1 trong 3 Nhóm ngành hàng, chọn Chủ thể sản xuất, điền Tên
            sản phẩm và thêm ít nhất 1 Ảnh sản phẩm (ảnh đầu tiên tự động làm ảnh đại diện) rồi bấm
            &ldquo;Publish changes&rdquo;.
          </p>
        </div>
        <div className="ocop-placement-box__confirm-right">
          <a
            href="/vi/san-pham-ocop"
            target="_blank"
            rel="noopener noreferrer"
            className="ocop-placement-box__preview-btn"
          >
            Xem trang Sản phẩm (/vi/san-pham-ocop) ↗
          </a>
        </div>
      </div>

      <div className="ocop-placement-box__step">
        <div className="ocop-placement-box__step-header">
          <span className="ocop-placement-box__step-num">CHỌN NHANH</span>
          <span className="ocop-placement-box__step-title">
            Bấm chọn <strong>Hạng sao công nhận OCOP</strong> cho sản phẩm:
          </span>
        </div>
        <div className="ocop-placement-box__main-grid">
          {starChoices.map((s) => {
            const active = selectedStars === s.value;
            return (
              <button
                key={s.value}
                type="button"
                onClick={() => handleChooseStars(s.value)}
                className={`ocop-placement-box__main-card ${
                  active ? 'ocop-placement-box__main-card--active' : ''
                }`}
              >
                <span className="ocop-placement-box__main-tag">{s.sub}</span>
                <strong className="ocop-placement-box__main-name">{s.title}</strong>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const OcopProducerPlacementHelper: React.FC = () => {
  return (
    <div className="ocop-placement-box">
      <div className="ocop-placement-box__confirm">
        <div className="ocop-placement-box__confirm-left">
          <div className="ocop-placement-box__badge">
            ✓ ĐƠN VỊ SẢN XUẤT — GẮN VỚI MỤC 3: SẢN PHẨM OCOP
          </div>
          <div className="ocop-placement-box__breadcrumb">
            <span>Chủ thể OCOP (HTX / Doanh nghiệp / Hộ sản xuất)</span>
            <span className="ocop-placement-box__arrow">➔</span>
            <strong className="ocop-placement-box__sub">
              Hiển thị thông tin liên hệ trên Thẻ &amp; Trang chi tiết Sản phẩm OCOP
            </strong>
          </div>
          <p className="ocop-placement-box__desc">
            Nhập Tên đơn vị, chọn Tỉnh/Thành ở cột phải, thêm Ảnh đại diện và Thông tin liên hệ
            (Điện thoại, Địa chỉ) rồi bấm &ldquo;Publish changes&rdquo;. Sau đó bạn có thể chọn Chủ
            thể này khi đăng Sản phẩm OCOP.
          </p>
        </div>
        <div className="ocop-placement-box__confirm-right">
          <Link href="/admin/collections/products/create" className="ocop-placement-box__preview-btn">
            + Sang trang Đăng Sản phẩm OCOP →
          </Link>
        </div>
      </div>
    </div>
  );
};

export const OcopDestinationPlacementHelper: React.FC = () => {
  return (
    <div className="ocop-placement-box">
      <div className="ocop-placement-box__confirm">
        <div className="ocop-placement-box__confirm-left">
          <div className="ocop-placement-box__badge">
            ✓ MỤC 5 TRÊN WEB: ĐIỂM ĐẾN DU LỊCH &amp; LÀNG NGHỀ
          </div>
          <div className="ocop-placement-box__breadcrumb">
            <span>Menu: Điểm đến du lịch</span>
            <span className="ocop-placement-box__arrow">➔</span>
            <strong className="ocop-placement-box__sub">
              Chọn 1 trong 3 mục con: Du lịch sinh thái • Làng nghề truyền thống • Điểm đến &amp; GIS
              chung
            </strong>
          </div>
          <p className="ocop-placement-box__desc">
            Điểm đến sau khi xuất bản sẽ tự động hiển thị trên trang Điểm đến du lịch và xuất hiện
            trên Bản đồ số GIS OCOP 34 Tỉnh/Thành.
          </p>
        </div>
        <div className="ocop-placement-box__confirm-right">
          <a
            href="/vi/diem-den-du-lich"
            target="_blank"
            rel="noopener noreferrer"
            className="ocop-placement-box__preview-btn"
          >
            Xem trang Điểm đến (/vi/diem-den-du-lich) ↗
          </a>
        </div>
      </div>
    </div>
  );
};

export const OcopEventPlacementHelper: React.FC = () => {
  return (
    <div className="ocop-placement-box">
      <div className="ocop-placement-box__confirm">
        <div className="ocop-placement-box__confirm-left">
          <div className="ocop-placement-box__badge">
            ✓ MỤC 1 TRÊN WEB: LỊCH SỰ KIỆN &amp; HỘI CHỢ XÚC TIẾN THƯƠNG MẠI
          </div>
          <div className="ocop-placement-box__breadcrumb">
            <span>Menu: Tin tức &amp; Sự kiện</span>
            <span className="ocop-placement-box__arrow">➔</span>
            <strong className="ocop-placement-box__sub">
              Mục con: Xúc tiến thương mại (Khối Sự kiện &amp; Hội chợ)
            </strong>
          </div>
          <p className="ocop-placement-box__desc">
            Dùng để đăng thông tin Hội chợ, Tuần lễ OCOP có Ngày bắt đầu, Ngày kết thúc và Địa điểm
            tổ chức.
          </p>
        </div>
        <div className="ocop-placement-box__confirm-right">
          <a
            href="/vi/tin-tuc-su-kien/xuc-tien-thuong-mai"
            target="_blank"
            rel="noopener noreferrer"
            className="ocop-placement-box__preview-btn"
          >
            Xem trang Xúc tiến thương mại ↗
          </a>
        </div>
      </div>
    </div>
  );
};

export const OcopLegalPlacementHelper: React.FC = () => {
  return (
    <div className="ocop-placement-box">
      <div className="ocop-placement-box__confirm">
        <div className="ocop-placement-box__confirm-left">
          <div className="ocop-placement-box__badge">
            ✓ MỤC 1 TRÊN WEB: BẢNG TRA CỨU VĂN BẢN CHÍNH SÁCH &amp; PHÁP QUY
          </div>
          <div className="ocop-placement-box__breadcrumb">
            <span>Menu: Tin tức &amp; Sự kiện</span>
            <span className="ocop-placement-box__arrow">➔</span>
            <strong className="ocop-placement-box__sub">
              Mục con: Chính sách và cơ chế OCOP (Bảng văn bản có file PDF tải về)
            </strong>
          </div>
          <p className="ocop-placement-box__desc">
            Dùng để đăng Quyết định, Nghị định, Thông tư có Số hiệu văn bản, Cơ quan ban hành, Ngày
            ban hành và Tệp PDF đính kèm để người dân xem và tải về.
          </p>
        </div>
        <div className="ocop-placement-box__confirm-right">
          <a
            href="/vi/tin-tuc-su-kien/chinh-sach-va-co-che"
            target="_blank"
            rel="noopener noreferrer"
            className="ocop-placement-box__preview-btn"
          >
            Xem trang Chính sách trên Web ↗
          </a>
        </div>
      </div>
    </div>
  );
};

export default OcopArticlePlacementHelper;

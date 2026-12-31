export function tuiIsRtl(element: Element): boolean {
    return element.closest('[dir="ltr"], [dir="rtl"]')?.matches('[dir="rtl"]') ?? false;
}

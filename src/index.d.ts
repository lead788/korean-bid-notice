export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface AnalyzeBidNoticeInput {
	/** 업무구분입니다. 기본 `용역`입니다. 아래 bizType 허용값 표의 값을 씁니다. 그 밖의 값은 조회 전에 실패합니다. */
	bizType?: string;
	/** 조회 시작 일시입니다. `YYYYMMDD` 또는 `YYYYMMDDHHMM`이며 하이픈·콜론은 지우고 읽습니다. 날짜만 보내면 그날 00:00부터입니다. `bidNtceNo`가 없으면 `endDate`와 함께 필수입니다. 예: `20261001` */
	startDate?: string;
	/** 조회 종료 일시입니다. 형식은 `startDate`와 같고, 날짜만 보내면 그날 23:59까지입니다. 시작일보다 빠를 수 없고 시작일과의 차이는 31일 이하여야 합니다. 예: `20261007` */
	endDate?: string;
	/** 입찰공고번호입니다. 숫자를 하나 이상 포함한 영문·숫자 1~20자이며 공백·하이픈 같은 구분자와 공고차수는 붙이지 않습니다. 보내면 이 공고만 조회하고, 기간을 함께 보내면 기간 조건도 겹쳐 적용합니다. 예: `R26BK01400001` */
	bidNtceNo?: string;
	/** 업종코드(숫자)입니다. 숫자 외 문자는 지우고 읽으며, 보내면 그 업종 공고만 조회합니다. */
	indstrytyCd?: string;
	/** 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. */
	pageNo?: number;
	/** 한 페이지에서 분석할 공고 수입니다. 기본 `10`, 최대 `999`이며 999를 넘으면 999로 맞춥니다. */
	numOfRows?: number;
}
/** 입찰 기회 분석 */
export function analyzeBidNotice(input: AnalyzeBidNoticeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AnalyzeBidAwardInput {
	/** 업무구분입니다. 기본 `용역`입니다. 아래 bizType 허용값 표의 값을 씁니다. 그 밖의 값은 조회 전에 실패합니다. */
	bizType?: string;
	/** 조회 시작 일시입니다. `YYYYMMDD` 또는 `YYYYMMDDHHMM`이며 하이픈·콜론은 지우고 읽습니다. 날짜만 보내면 그날 00:00부터입니다. `bidNtceNo`가 없으면 `endDate`와 함께 필수입니다. 예: `20260901` */
	startDate?: string;
	/** 조회 종료 일시입니다. 형식은 `startDate`와 같고, 날짜만 보내면 그날 23:59까지입니다. 시작일보다 빠를 수 없고 시작일과의 차이는 31일 이하여야 합니다. 예: `20260930` */
	endDate?: string;
	/** 입찰공고번호입니다. 숫자를 하나 이상 포함한 영문·숫자 1~20자이며 공백·하이픈 같은 구분자와 공고차수는 붙이지 않습니다. 보내면 이 공고의 결과만 조회하고, 기간을 함께 보내면 기간 조건도 겹쳐 적용합니다. 예: `R26BK01300001` */
	bidNtceNo?: string;
	/** 업종코드(숫자)입니다. 숫자 외 문자는 지우고 읽으며, 보내면 그 업종 결과만 조회합니다. */
	indstrytyCd?: string;
	/** 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. */
	pageNo?: number;
	/** 한 페이지에서 분석할 결과 수입니다. 기본 `10`, 최대 `999`이며 999를 넘으면 999로 맞춥니다. */
	numOfRows?: number;
}
/** 낙찰 경쟁 분석 */
export function analyzeBidAward(input: AnalyzeBidAwardInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	analyzeBidNotice(input: AnalyzeBidNoticeInput, options?: ApickOptions): Promise<ApickResponse>;
	analyzeBidAward(input: AnalyzeBidAwardInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof analyzeBidNotice;
export default main;

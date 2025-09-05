
export interface University {
  country: CountryCode;
  name: string;
  shortName: string;
  website: string;
  domain: string;
}

export interface StudentProfile {
  name: string;
  dob: string;
  course: string;
  schedule: string;
  room: string;
  studentId: string;
  validUntil: string;
  email: string;
}

export type CountryCode = "VN" | "IN" | "KR" | "JP" | "GB" | "US" | "BR" | "SA" | "ID" | "EG";

export interface Country {
  code: CountryCode;
  name: string;
}

export interface Labels {
  title: string;
  id: string;
  name: string;
  dob: string;
  course: string;
  expires: string;
  schedule: string;
  room: string;
  email: string;
}

export interface Background {
  id: string;
  name: string;
  style: React.CSSProperties;
}

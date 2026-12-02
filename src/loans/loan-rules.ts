import { BadRequestException } from "@nestjs/common";

export function hitungDenda(tanggalPinjam: Date, tanggalKembali: Date): number {
    if(tanggalKembali < tanggalPinjam) {
        throw new BadRequestException('Tanggal kembali harus lebih besar dari tanggal pinjam');
    }

    let denda = 0;

    const dendaPerHari: number = 1000;

    const selisihHari: number = (tanggalKembali.getTime() - tanggalPinjam.getTime()) / 86400000;

    const hariDenda = selisihHari - 7;

    if(hariDenda > 0 ) {
        denda =  dendaPerHari * hariDenda;
    }

    return denda;
}

export function bolehMeminjam(pinjamanAktif: number, stok: number,): { boleh: true } | { boleh: false; alasan: string } {
    if(pinjamanAktif >= 3) {
        return {
            boleh: false,
            alasan: "Batas 3 pinjaman aktif tercapai"
        }
    }

    if(stok <= 0) {
        return {
            boleh: false,
            alasan: "Stok habis"
        }
    }

    return {
        boleh: true
    }
}
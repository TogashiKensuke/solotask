import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { feedback, timestamp } = body

    // ここでフィードバックの保存処理を実装
    // 例：データベースへの保存など
    
    return NextResponse.json({ 
      success: true, 
      message: 'フィードバックを受け付けました' 
    })
  } catch (error) {
    console.error('Error processing feedback:', error)
    return NextResponse.json(
      { success: false, message: 'フィードバックの処理中にエラーが発生しました' },
      { status: 500 }
    )
  }
} 